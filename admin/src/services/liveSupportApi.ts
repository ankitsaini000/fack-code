const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://rwew.onrender.com/api';

export interface LiveSupportMessage {
  _id: string;
  userId?: string;
  userName: string;
  userEmail: string;
  userRole: 'client' | 'creator' | 'admin' | 'brand';
  message: string;
  status: 'pending' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: 'technical' | 'billing' | 'account' | 'general' | 'feature_request' | 'bug_report';
  adminResponse?: string;
  adminId?: string;
  adminName?: string;
  resolvedAt?: string;
  createdAt: string;
  updatedAt: string;
  isRead: boolean;
  readAt?: string;
}

export interface CreateSupportMessageData {
  userName: string;
  userEmail: string;
  userRole: 'client' | 'creator' | 'admin' | 'brand';
  message: string;
  category?: 'technical' | 'billing' | 'account' | 'general' | 'feature_request' | 'bug_report';
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  userId?: string;
}

export interface SupportStats {
  total: number;
  unread: number;
  pending: number;
  urgent: number;
  status: Array<{ _id: string; count: number }>;
  priority: Array<{ _id: string; count: number }>;
  category: Array<{ _id: string; count: number }>;
}

export interface SupportMessagesResponse {
  success: boolean;
  data: {
    messages: LiveSupportMessage[];
    pagination: {
      currentPage: number;
      totalPages: number;
      totalMessages: number;
      hasNext: boolean;
      hasPrev: boolean;
    };
  };
}

export interface SupportStatsResponse {
  success: boolean;
  data: SupportStats;
}

class LiveSupportApi {
  private getAuthHeaders() {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }

  async createSupportMessage(data: CreateSupportMessageData): Promise<{ success: boolean; data: LiveSupportMessage; message: string }> {
    const response = await fetch(`${API_BASE_URL}/live-support/submit`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(data),
    });

    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.message || 'Failed to create support message');
    }
    return result;
  }

  async getAllSupportMessages(params: {
    page?: number;
    limit?: number;
    status?: string;
    priority?: string;
    category?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  } = {}): Promise<SupportMessagesResponse> {
    try {
      const queryParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString());
        }
      });

      const response = await fetch(`${API_BASE_URL}/live-support/admin/all?${queryParams}`, {
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('Authentication required. Please login again.');
        } else if (response.status === 404) {
          throw new Error('Support messages endpoint not found. Please check if the backend is running.');
        } else if (response.status >= 500) {
          throw new Error('Server error. Please try again later.');
        }
      }

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || 'Failed to fetch support messages');
      }
      return result;
    } catch (error: any) {
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error('Network error. Please check your connection and ensure the backend server is running.');
      }
      throw error;
    }
  }

  async getSupportMessageById(id: string): Promise<{ success: boolean; data: LiveSupportMessage }> {
    const response = await fetch(`${API_BASE_URL}/live-support/admin/${id}`, {
      headers: this.getAuthHeaders(),
    });

    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.message || 'Failed to fetch support message');
    }
    return result;
  }

  async updateSupportMessage(id: string, data: {
    status?: string;
    adminResponse?: string;
    priority?: string;
  }): Promise<{ success: boolean; data: LiveSupportMessage; message: string }> {
    const response = await fetch(`${API_BASE_URL}/live-support/admin/${id}`, {
      method: 'PUT',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(data),
    });

    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.message || 'Failed to update support message');
    }
    return result;
  }

  async markMessageAsRead(id: string): Promise<{ success: boolean; message: string }> {
    const response = await fetch(`${API_BASE_URL}/live-support/admin/${id}/read`, {
      method: 'PATCH',
      headers: this.getAuthHeaders(),
    });

    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.message || 'Failed to mark message as read');
    }
    return result;
  }

  async getSupportStats(): Promise<SupportStatsResponse> {
    const response = await fetch(`${API_BASE_URL}/live-support/admin/stats`, {
      headers: this.getAuthHeaders(),
    });

    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.message || 'Failed to fetch support statistics');
    }
    return result;
  }

  async getUserSupportMessages(userId: string, page: number = 1, limit: number = 10): Promise<SupportMessagesResponse> {
    const response = await fetch(`${API_BASE_URL}/live-support/user/${userId}?page=${page}&limit=${limit}`, {
      headers: this.getAuthHeaders(),
    });

    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.message || 'Failed to fetch user support messages');
    }
    return result;
  }

  async deleteSupportMessage(id: string): Promise<{ success: boolean; message: string }> {
    const response = await fetch(`${API_BASE_URL}/live-support/admin/${id}`, {
      method: 'DELETE',
      headers: this.getAuthHeaders(),
    });

    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.message || 'Failed to delete support message');
    }
    return result;
  }
}

export const liveSupportApi = new LiveSupportApi();
