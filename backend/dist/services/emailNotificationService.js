"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sendEmail_1 = __importDefault(require("../utils/sendEmail"));
const User_1 = __importDefault(require("../models/User"));
class EmailNotificationService {
    /**
     * Send email notification for any notification type
     */
    static async sendNotificationEmail(data) {
        try {
            // Get recipient user details
            const recipient = await User_1.default.findById(data.recipientId).select('email fullName username');
            if (!recipient || !recipient.email) {
                console.log(`No email found for user ${data.recipientId}`);
                return;
            }
            // Get sender details if applicable
            let senderName = 'Someone';
            if (data.fromUserId) {
                const sender = await User_1.default.findById(data.fromUserId).select('fullName username');
                if (sender) {
                    senderName = sender.fullName || sender.username || 'Someone';
                }
            }
            // Generate email content based on notification type
            const emailContent = this.generateEmailContent(data, recipient, senderName);
            // Send the email
            await (0, sendEmail_1.default)({
                email: recipient.email,
                subject: emailContent.subject,
                message: emailContent.html
            });
            console.log(`[Email Notification] Sent ${data.notificationType} email to ${recipient.email}`);
        }
        catch (error) {
            console.error(`[Email Notification] Failed to send ${data.notificationType} email:`, error);
            // Don't throw error to avoid breaking the main notification flow
        }
    }
    /**
     * Generate email content based on notification type
     */
    static generateEmailContent(data, recipient, senderName) {
        var _a, _b, _c, _d, _e;
        const baseUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
        const recipientName = recipient.fullName || recipient.username || 'there';
        switch (data.notificationType) {
            case 'message':
                return {
                    subject: `New message from ${senderName}`,
                    html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <div style="background: #f8f9fa; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
                <h2 style="color: #333; margin: 0;">💬 New Message</h2>
              </div>
              <div style="background: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                <p style="font-size: 16px; color: #333; margin-bottom: 20px;">
                  Hi ${recipientName},
                </p>
                <p style="font-size: 16px; color: #333; margin-bottom: 20px;">
                  You have received a new message from <strong>${senderName}</strong>.
                </p>
                <div style="background: #f8f9fa; padding: 20px; border-radius: 6px; margin: 20px 0;">
                  <p style="margin: 0; color: #666; font-style: italic;">
                    "${data.message}"
                  </p>
                </div>
                <div style="text-align: center; margin: 30px 0;">
                  <a href="${baseUrl}/messages" style="display: inline-block; padding: 12px 30px; background: #2563eb; color: white; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">
                    View Message
                  </a>
                </div>
                <p style="font-size: 14px; color: #666; margin-top: 30px; text-align: center;">
                  Best regards,<br>The Team
                </p>
              </div>
            </div>
          `
                };
            case 'like':
                return {
                    subject: `${senderName} liked your profile!`,
                    html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <div style="background: #f8f9fa; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
                <h2 style="color: #333; margin: 0;">❤️ New Like</h2>
              </div>
              <div style="background: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                <p style="font-size: 16px; color: #333; margin-bottom: 20px;">
                  Hi ${recipientName},
                </p>
                <p style="font-size: 16px; color: #333; margin-bottom: 20px;">
                  Great news! <strong>${senderName}</strong> has liked your creator profile.
                </p>
                <p style="font-size: 16px; color: #333; margin-bottom: 20px;">
                  This could be the start of a great collaboration opportunity!
                </p>
                <div style="text-align: center; margin: 30px 0;">
                  <a href="${baseUrl}/profile" style="display: inline-block; padding: 12px 30px; background: #2563eb; color: white; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">
                    View Your Profile
                  </a>
                </div>
                <p style="font-size: 14px; color: #666; margin-top: 30px; text-align: center;">
                  Best regards,<br>The Team
                </p>
              </div>
            </div>
          `
                };
            case 'order':
                return {
                    subject: `Order Update: ${((_a = data.additionalData) === null || _a === void 0 ? void 0 : _a.orderTitle) || 'Your Order'}`,
                    html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <div style="background: #f8f9fa; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
                <h2 style="color: #333; margin: 0;">📋 Order Update</h2>
              </div>
              <div style="background: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                <p style="font-size: 16px; color: #333; margin-bottom: 20px;">
                  Hi ${recipientName},
                </p>
                <p style="font-size: 16px; color: #333; margin-bottom: 20px;">
                  ${data.message}
                </p>
                ${((_b = data.additionalData) === null || _b === void 0 ? void 0 : _b.orderId) ? `
                  <div style="background: #f8f9fa; padding: 20px; border-radius: 6px; margin: 20px 0;">
                    <p style="margin: 0; color: #666;">
                      <strong>Order ID:</strong> ${data.additionalData.orderId}
                    </p>
                  </div>
                ` : ''}
                <div style="text-align: center; margin: 30px 0;">
                  <a href="${baseUrl}/dashboard" style="display: inline-block; padding: 12px 30px; background: #2563eb; color: white; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">
                    View Dashboard
                  </a>
                </div>
                <p style="font-size: 14px; color: #666; margin-top: 30px; text-align: center;">
                  Best regards,<br>The Team
                </p>
              </div>
            </div>
          `
                };
            case 'promotion':
                return {
                    subject: ((_c = data.additionalData) === null || _c === void 0 ? void 0 : _c.isApplication) ?
                        `New Application for Your Promotion` :
                        `New Promotion Opportunity!`,
                    html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <div style="background: #f8f9fa; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
                <h2 style="color: #333; margin: 0;">🎯 ${((_d = data.additionalData) === null || _d === void 0 ? void 0 : _d.isApplication) ? 'New Application' : 'Promotion'}</h2>
              </div>
              <div style="background: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                <p style="font-size: 16px; color: #333; margin-bottom: 20px;">
                  Hi ${recipientName},
                </p>
                <p style="font-size: 16px; color: #333; margin-bottom: 20px;">
                  ${data.message}
                </p>
                ${((_e = data.additionalData) === null || _e === void 0 ? void 0 : _e.promotionTitle) ? `
                  <div style="background: #f8f9fa; padding: 20px; border-radius: 6px; margin: 20px 0;">
                    <p style="margin: 0; color: #666;">
                      <strong>Promotion:</strong> ${data.additionalData.promotionTitle}
                    </p>
                  </div>
                ` : ''}
                <div style="text-align: center; margin: 30px 0;">
                  <a href="${baseUrl}/dashboard" style="display: inline-block; padding: 12px 30px; background: #2563eb; color: white; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">
                    View Dashboard
                  </a>
                </div>
                <p style="font-size: 14px; color: #666; margin-top: 30px; text-align: center;">
                  Best regards,<br>The Team
                </p>
              </div>
            </div>
          `
                };
            case 'quote_request':
                return {
                    subject: `New Quote Request`,
                    html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <div style="background: #f8f9fa; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
                <h2 style="color: #333; margin: 0;">💰 Quote Request</h2>
              </div>
              <div style="background: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                <p style="font-size: 16px; color: #333; margin-bottom: 20px;">
                  Hi ${recipientName},
                </p>
                <p style="font-size: 16px; color: #333; margin-bottom: 20px;">
                  ${data.message}
                </p>
                <div style="text-align: center; margin: 30px 0;">
                  <a href="${baseUrl}/dashboard" style="display: inline-block; padding: 12px 30px; background: #2563eb; color: white; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">
                    Respond to Request
                  </a>
                </div>
                <p style="font-size: 14px; color: #666; margin-top: 30px; text-align: center;">
                  Best regards,<br>The Team
                </p>
              </div>
            </div>
          `
                };
            case 'quote_accepted':
                return {
                    subject: `Quote Accepted!`,
                    html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <div style="background: #f8f9fa; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
                <h2 style="color: #333; margin: 0;">✅ Quote Accepted</h2>
              </div>
              <div style="background: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                <p style="font-size: 16px; color: #333; margin-bottom: 20px;">
                  Hi ${recipientName},
                </p>
                <p style="font-size: 16px; color: #333; margin-bottom: 20px;">
                  Great news! Your quote has been accepted by the client.
                </p>
                <p style="font-size: 16px; color: #333; margin-bottom: 20px;">
                  ${data.message}
                </p>
                <div style="text-align: center; margin: 30px 0;">
                  <a href="${baseUrl}/dashboard" style="display: inline-block; padding: 12px 30px; background: #2563eb; color: white; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">
                    View Details
                  </a>
                </div>
                <p style="font-size: 14px; color: #666; margin-top: 30px; text-align: center;">
                  Best regards,<br>The Team
                </p>
              </div>
            </div>
          `
                };
            case 'quote_rejected':
                return {
                    subject: `Quote Update`,
                    html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <div style="background: #f8f9fa; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
                <h2 style="color: #333; margin: 0;">📝 Quote Update</h2>
              </div>
              <div style="background: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                <p style="font-size: 16px; color: #333; margin-bottom: 20px;">
                  Hi ${recipientName},
                </p>
                <p style="font-size: 16px; color: #333; margin-bottom: 20px;">
                  ${data.message}
                </p>
                <div style="text-align: center; margin: 30px 0;">
                  <a href="${baseUrl}/dashboard" style="display: inline-block; padding: 12px 30px; background: #2563eb; color: white; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">
                    View Details
                  </a>
                </div>
                <p style="font-size: 14px; color: #666; margin-top: 30px; text-align: center;">
                  Best regards,<br>The Team
                </p>
              </div>
            </div>
          `
                };
            default:
                return {
                    subject: 'New Notification',
                    html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <div style="background: #f8f9fa; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
                <h2 style="color: #333; margin: 0;">🔔 Notification</h2>
              </div>
              <div style="background: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                <p style="font-size: 16px; color: #333; margin-bottom: 20px;">
                  Hi ${recipientName},
                </p>
                <p style="font-size: 16px; color: #333; margin-bottom: 20px;">
                  ${data.message}
                </p>
                <div style="text-align: center; margin: 30px 0;">
                  <a href="${baseUrl}/dashboard" style="display: inline-block; padding: 12px 30px; background: #2563eb; color: white; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">
                    View Dashboard
                  </a>
                </div>
                <p style="font-size: 14px; color: #666; margin-top: 30px; text-align: center;">
                  Best regards,<br>The Team
                </p>
              </div>
            </div>
          `
                };
        }
    }
    /**
     * Send email for message notifications
     */
    static async sendMessageNotification(recipientId, senderId, message) {
        await this.sendNotificationEmail({
            recipientId,
            notificationType: 'message',
            message,
            fromUserId: senderId
        });
    }
    /**
     * Send email for like notifications
     */
    static async sendLikeNotification(recipientId, senderId) {
        await this.sendNotificationEmail({
            recipientId,
            notificationType: 'like',
            message: 'Someone liked your profile',
            fromUserId: senderId
        });
    }
    /**
     * Send email for order notifications
     */
    static async sendOrderNotification(recipientId, message, additionalData) {
        await this.sendNotificationEmail({
            recipientId,
            notificationType: 'order',
            message,
            additionalData
        });
    }
    /**
     * Send email for promotion notifications
     */
    static async sendPromotionNotification(recipientId, message, additionalData) {
        await this.sendNotificationEmail({
            recipientId,
            notificationType: 'promotion',
            message,
            additionalData
        });
    }
    /**
     * Send email for quote request notifications
     */
    static async sendQuoteRequestNotification(recipientId, message, additionalData) {
        await this.sendNotificationEmail({
            recipientId,
            notificationType: 'quote_request',
            message,
            additionalData
        });
    }
    /**
     * Send email for quote accepted notifications
     */
    static async sendQuoteAcceptedNotification(recipientId, message, additionalData) {
        await this.sendNotificationEmail({
            recipientId,
            notificationType: 'quote_accepted',
            message,
            additionalData
        });
    }
    /**
     * Send email for quote rejected notifications
     */
    static async sendQuoteRejectedNotification(recipientId, message, additionalData) {
        await this.sendNotificationEmail({
            recipientId,
            notificationType: 'quote_rejected',
            message,
            additionalData
        });
    }
}
exports.default = EmailNotificationService;
