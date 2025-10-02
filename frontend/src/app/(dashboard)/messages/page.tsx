'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter, useSearchParams } from 'next/navigation';
import { getConversations } from '@/services/api';
import { Conversation } from '@/types/conversation';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import ConversationItem from '@/components/messages/ConversationItem';
import ChatWindow from '@/components/chat/ChatWindow';
import { useSocket } from '@/hooks/useSocket';

export default function MessagesPage() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<{
    _id: string;
    otherParticipant: {
      _id: string;
      fullName: string;
      avatar?: string;
      username: string;
    };
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const socket = useSocket();
  // Track mobile view: 'list' or 'chat'
  const [mobileView, setMobileView] = useState<'list' | 'chat'>('list');
  // Notification state
  const [notification, setNotification] = useState<{
    message: string;
    sender: string;
    conversationId: string;
  } | null>(null);
  // Connection status
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'disconnected'>('connecting');

  // Switch to chat view on mobile when a conversation is selected
  useEffect(() => {
    if (selectedConversation) {
      setMobileView('chat');
    }
  }, [selectedConversation]);

  // If user goes back to conversation list, clear selectedConversation
  const handleBackToList = () => {
    setMobileView('list');
    setSelectedConversation(null);
  };

  useEffect(() => {
    const checkAuth = async () => {
      if (!isAuthenticated) {
        // Redirect to landing page instead of login with redirect parameter
        router.push('/');
        return;
      }
      await fetchConversations(true);
    };

    checkAuth();
  }, [isAuthenticated]);

  useEffect(() => {
    if (!searchParams) return;
    
    const conversationId = searchParams.get('conversation');
    if (conversationId && conversations.length > 0) {
      const conversation = conversations.find(conv => conv._id === conversationId);
      if (conversation) {
        setSelectedConversation({
          _id: conversation._id,
          otherParticipant: {
            _id: conversation.otherUser._id,
            fullName: conversation.otherUser.fullName,
            avatar: conversation.otherUser.avatar,
            username: conversation.otherUser.username || ''
          }
        });
      }
    }
  }, [conversations, searchParams]);

  // Real-time socket listeners for conversation updates
  useEffect(() => {
    if (!socket || !user) return;

    console.log('Setting up real-time conversation listeners');

    // Connection status listeners
    socket.on('connect', () => {
      console.log('Socket connected');
      setConnectionStatus('connected');
    });

    socket.on('disconnect', () => {
      console.log('Socket disconnected');
      setConnectionStatus('disconnected');
    });

    socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error);
      setConnectionStatus('disconnected');
    });

    // Add error handling for socket events
    socket.on('error', (error) => {
      console.error('Socket error:', error);
    });

    // Listen for new messages that update conversation list
    socket.on('new_message', (message: any) => {
      console.log('Received new message for conversation update:', message);
      
      // Show notification toast only for messages from other users
      if (message.sender._id !== user._id) {
        setNotification({
          message: message.content,
          sender: message.sender.fullName,
          conversationId: message.conversation
        });
        
        // Auto-hide notification after 3 seconds
        setTimeout(() => {
          setNotification(null);
        }, 3000);
        
        // Play notification sound for new messages (optional)
        try {
          const audio = new Audio('/notification.mp3');
          audio.volume = 0.3;
          audio.play().catch(() => {
            // Ignore errors if audio can't play
          });
        } catch (error) {
          // Ignore audio errors
        }
      }
      
      // Update the conversation list with the new message (for both sent and received messages)
      setConversations(prev => {
        const updatedConversations = [...prev];
        const conversationIndex = updatedConversations.findIndex(
          conv => conv._id === message.conversation
        );
        
        if (conversationIndex !== -1) {
          // Update existing conversation
          const updatedConversation = {
            ...updatedConversations[conversationIndex],
            lastMessage: {
              _id: message._id,
              content: message.content,
              sender: message.sender,
              createdAt: message.createdAt || new Date().toISOString(),
              isRead: message.sender._id === user._id ? true : false // User's own messages are read
            },
            unreadCount: message.sender._id === user._id 
              ? updatedConversations[conversationIndex].unreadCount 
              : (updatedConversations[conversationIndex].unreadCount || 0) + 1
          };
          
          // Move updated conversation to top
          updatedConversations.splice(conversationIndex, 1);
          updatedConversations.unshift(updatedConversation);
        } else {
          // This is a new conversation - fetch all conversations to get the complete data
          fetchConversations();
        }
        
        return updatedConversations;
      });
    });

    // Listen for conversation updates (when messages are read, etc.)
    socket.on('conversation_update', (updatedConversation: any) => {
      console.log('Received conversation update:', updatedConversation);
      
      setConversations(prev => {
        const updatedConversations = [...prev];
        const conversationIndex = updatedConversations.findIndex(
          conv => conv._id === updatedConversation._id
        );
        
        if (conversationIndex !== -1) {
          // Update existing conversation
          updatedConversations[conversationIndex] = {
            ...updatedConversations[conversationIndex],
            ...updatedConversation,
            // Preserve otherUser data
            otherUser: updatedConversations[conversationIndex].otherUser
          };
          
          // If this conversation was updated, move it to top if it has a new message
          if (updatedConversation.lastMessage) {
            const updatedConv = updatedConversations.splice(conversationIndex, 1)[0];
            updatedConversations.unshift(updatedConv);
          }
        }
        
        return updatedConversations;
      });
    });

    // Listen for message read status updates
    socket.on('message_read', ({ conversationId, messageIds, userId }) => {
      console.log('Messages marked as read:', { conversationId, messageIds, userId });
      
      setConversations(prev => {
        return prev.map(conv => {
          if (conv._id === conversationId) {
            return {
              ...conv,
              unreadCount: Math.max(0, (conv.unreadCount || 0) - (messageIds?.length || 1))
            };
          }
          return conv;
        });
      });
    });

    // Listen for messages sent by the current user
    socket.on('message_sent', ({ messageId, conversationId, message }) => {
      console.log('Message sent by current user via socket:', { messageId, conversationId, message });
      
      // Update the conversation list with the sent message
      setConversations(prev => {
        const updatedConversations = [...prev];
        const conversationIndex = updatedConversations.findIndex(
          conv => conv._id === conversationId
        );
        
        if (conversationIndex !== -1) {
          // Update existing conversation
          const updatedConversation = {
            ...updatedConversations[conversationIndex],
            lastMessage: {
              _id: message._id,
              content: message.content,
              sender: message.sender,
              createdAt: message.sentAt || new Date().toISOString(),
              isRead: true // User's own messages are always read
            },
            unreadCount: updatedConversations[conversationIndex].unreadCount // Don't change unread count for sent messages
          };
          
          // Move updated conversation to top
          updatedConversations.splice(conversationIndex, 1);
          updatedConversations.unshift(updatedConversation);
          
          console.log('Updated conversation via socket:', updatedConversation);
        }
        
        return updatedConversations;
      });
    });

    // Cleanup listeners on unmount
    return () => {
      if (socket) {
        socket.off('connect');
        socket.off('disconnect');
        socket.off('connect_error');
        socket.off('error');
        socket.off('new_message');
        socket.off('conversation_update');
        socket.off('message_read');
        socket.off('message_sent');
      }
    };
  }, [socket, user]);

  // Periodic refresh to ensure conversation list stays up to date (less aggressive)
  useEffect(() => {
    const interval = setInterval(() => {
      if (socket?.connected && user) {
        fetchConversations();
      }
    }, 60000); // Refresh every 60 seconds to avoid conflicts

    return () => clearInterval(interval);
  }, [socket, user]);

  // Listen for custom message sent events
  useEffect(() => {
    const handleMessageSent = (event: CustomEvent) => {
      const { conversationId, message } = event.detail;
      console.log('Received custom message sent event:', { conversationId, message });
      updateConversationWithNewMessage(conversationId, message);
    };

    window.addEventListener('messageSent', handleMessageSent as EventListener);
    
    return () => {
      window.removeEventListener('messageSent', handleMessageSent as EventListener);
    };
  }, []);

  // Removed window focus refresh to prevent conflicts with typing

  const fetchConversations = async (showLoading = false) => {
    try {
      if (showLoading) {
      setLoading(true);
      }
      setError(null);
      const data = await getConversations();
      // Filter out null/undefined conversations and ensure they have required properties
      const validConversations = (Array.isArray(data) ? data : [])
        .filter(conversation => 
          conversation && 
          conversation._id && 
          conversation.otherUser && 
          conversation.otherUser._id
        );
      
      // Sort conversations by lastMessage?.createdAt descending, fallback to createdAt
      const sorted = validConversations.sort((a: Conversation, b: Conversation) => {
        const dateA = a.lastMessage?.createdAt ? new Date(a.lastMessage.createdAt).getTime() : new Date(a.createdAt).getTime();
        const dateB = b.lastMessage?.createdAt ? new Date(b.lastMessage.createdAt).getTime() : new Date(b.createdAt).getTime();
        return dateB - dateA;
      });
      setConversations(sorted);
    } catch (err: any) {
      console.error('Error fetching conversations:', err);
      setError('Failed to load conversations. Please try again later.');
    } finally {
      if (showLoading) {
      setLoading(false);
      }
    }
  };

  // Function to refresh conversations (can be called manually)
  const refreshConversations = () => {
    fetchConversations(true);
  };

  const handleSelectConversation = (conversation: Conversation) => {
    setSelectedConversation({
      _id: conversation._id,
      otherParticipant: {
        _id: conversation.otherUser._id,
        fullName: conversation.otherUser.fullName,
        avatar: conversation.otherUser.avatar,
        username: conversation.otherUser.username || ''
      }
    });
  };

  // Function to update conversation list when a message is sent
  const updateConversationWithNewMessage = (conversationId: string, message: any) => {
    console.log('Updating conversation with new message:', { conversationId, message });
    setConversations(prev => {
      const updatedConversations = [...prev];
      const conversationIndex = updatedConversations.findIndex(
        conv => conv._id === conversationId
      );
      
      if (conversationIndex !== -1) {
        // Update existing conversation
        const updatedConversation = {
          ...updatedConversations[conversationIndex],
          lastMessage: {
            _id: message._id,
            content: message.content,
            sender: message.sender,
            createdAt: message.sentAt || new Date().toISOString(),
            isRead: true // User's own messages are always read
          },
          unreadCount: updatedConversations[conversationIndex].unreadCount // Don't change unread count for sent messages
        };
        
        // Move updated conversation to top
        updatedConversations.splice(conversationIndex, 1);
        updatedConversations.unshift(updatedConversation);
        
        console.log('Updated conversation list:', updatedConversations[0]);
      }
      
      return updatedConversations;
    });
  };

  // Create global functions that can be called from anywhere
  useEffect(() => {
    (window as any).updateConversationList = updateConversationWithNewMessage;
    (window as any).refreshConversations = refreshConversations;
    return () => {
      delete (window as any).updateConversationList;
      delete (window as any).refreshConversations;
    };
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent"></div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="text-red-500 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Error Loading Conversations</h3>
            <p className="text-gray-600 mb-4">{error}</p>
            <button
              onClick={() => fetchConversations(true)}
              className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition"
            >
              Try Again
            </button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      {/* Notification Toast */}
      {notification && (
        <div 
          className="fixed top-4 right-4 z-50 bg-white rounded-lg shadow-lg border border-gray-200 p-4 max-w-sm cursor-pointer hover:shadow-xl transition-shadow"
          style={{
            animation: 'slideInRight 0.3s ease-out'
          }}
          onClick={() => {
            // Find the conversation and navigate to it
            const conversation = conversations.find(conv => conv._id === notification.conversationId);
            if (conversation) {
              setSelectedConversation({
                _id: conversation._id,
                otherParticipant: {
                  _id: conversation.otherUser._id,
                  fullName: conversation.otherUser.fullName,
                  avatar: conversation.otherUser.avatar,
                  username: conversation.otherUser.username || ''
                }
              });
              setMobileView('chat');
            }
            setNotification(null);
          }}
        >
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 animate-pulse"></div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">{notification.sender}</p>
              <p className="text-sm text-gray-600 mt-1 line-clamp-2">{notification.message}</p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setNotification(null);
              }}
              className="text-gray-400 hover:text-gray-600"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
      
      <div className="flex h-screen bg-gradient-to-br from-gray-50 to-purple-50 relative">
        {/* Conversations List */}
        <div
          className={
            `w-full md:w-1/3 border-r border-gray-200 bg-white/80 backdrop-blur-md overflow-y-auto transition-all duration-300 h-screen ` +
            `${mobileView === 'list' ? 'block' : 'hidden'} md:block`
          }
        >
          {/* Sticky Header */}
          <div className="sticky top-0 z-10 bg-white/90 backdrop-blur-md border-b border-gray-100 p-2 md:p-4 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-2 md:gap-3">
              {/* Back button for mobile only */}
              <button
                onClick={() => router.back()}
                className="md:hidden p-1.5 rounded-full hover:bg-gray-100 text-gray-700 transition-colors"
                aria-label="Go back"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h1 className="text-lg md:text-2xl font-bold text-gray-900">Messages</h1>
              {/* Real-time indicator */}
              <div className="flex items-center gap-1 text-xs">
                {connectionStatus === 'connected' && (
                  <div className="flex items-center gap-1 text-green-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    {/* <span className="hidden sm:inline">Live</span> */}
                  </div>
                )}
                {connectionStatus === 'connecting' && (
                  <div className="flex items-center gap-1 text-yellow-600">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
                    {/* <span className="hidden sm:inline">Connecting...</span> */}
                  </div>
                )}
                {connectionStatus === 'disconnected' && (
                  <div className="flex items-center gap-1 text-red-600">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    {/* <span className="hidden sm:inline">Offline</span> */}
                  </div>
                )}
              </div>
            </div>
            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              {/* Refresh Button */}
              <button
                onClick={() => refreshConversations()}
                className="p-1.5 md:p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
                title="Refresh conversations"
                aria-label="Refresh conversations"
                disabled={loading}
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className={`h-4 w-4 md:h-5 md:w-5 ${loading ? 'animate-spin' : ''}`} 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>
              {/* New Conversation Button */}
            {/* <button
                className="p-1.5 md:p-2 rounded-full bg-purple-600 hover:bg-purple-700 text-white shadow transition"
              title="Start new conversation"
              aria-label="Start new conversation"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button> */}
            </div>
          </div>
          <div className="p-1 md:p-4">
            {conversations.length === 0 ? (
              <div className="text-center py-8 md:py-12">
                <div className="text-gray-400 mb-3 md:mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 md:h-12 md:w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <h3 className="text-base md:text-lg font-medium text-gray-900 mb-1 md:mb-2">No Messages Yet</h3>
                <p className="text-sm md:text-base text-gray-600">Start a conversation with a creator to see your messages here.</p>
              </div>
            ) :
              <div className="space-y-1 md:space-y-4">
                {conversations.filter(conversation => conversation && conversation._id).map((conversation) => (
                  <div
                    key={conversation._id}
                    onClick={() => {
                      setSelectedConversation({
                        _id: conversation._id,
                        otherParticipant: {
                          _id: conversation.otherUser._id,
                          fullName: conversation.otherUser.fullName,
                          avatar: conversation.otherUser.avatar,
                          username: conversation.otherUser.username || ''
                        }
                      });
                      setMobileView('chat');
                    }}
                    className={`cursor-pointer rounded-lg transition-all duration-200 ${selectedConversation?._id === conversation._id ? 'ring-2 ring-purple-400 bg-purple-50/60' : 'hover:bg-purple-50/40'}`}
                  >
                    <ConversationItem
                      conversation={conversation}
                      onClick={() => {
                        setSelectedConversation({
                          _id: conversation._id,
                          otherParticipant: {
                            _id: conversation.otherUser._id,
                            fullName: conversation.otherUser.fullName,
                            avatar: conversation.otherUser.avatar,
                            username: conversation.otherUser.username || ''
                          }
                        });
                        setMobileView('chat');
                      }}
                    />
                  </div>
                ))}
              </div>
            }
          </div>
        </div>

        {/* Chat Window */}
        <div
          className={
            `w-full md:flex-1 bg-gray-50/80 transition-all duration-300 h-screen ` +
            `${mobileView === 'chat' ? 'block' : 'hidden'} md:flex`
          }
        >
          {selectedConversation ? (
            <div className="h-full w-full flex flex-col relative">
              <div className="flex-1 flex flex-col min-h-0">
                <ChatWindow
                  conversationId={selectedConversation._id}
                  otherParticipant={{
                    _id: selectedConversation.otherParticipant._id,
                    fullName: selectedConversation.otherParticipant.fullName,
                    avatar: selectedConversation.otherParticipant.avatar,
                    username: selectedConversation.otherParticipant.username
                  }}
                />
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500 animate-fade-in px-4">
              <div className="text-center">
                <div className="text-gray-400 mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <span className="hidden md:block text-lg">Select a conversation to start chatting</span>
                <span className="md:hidden text-base">Select a conversation</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}