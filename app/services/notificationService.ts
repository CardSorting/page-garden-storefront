
import { supabase } from '@/integrations/supabase/client';

export interface CreateNotificationParams {
  userId: string;
  type: 'like' | 'comment' | 'follow' | 'app_approval' | 'app_rejection' | 'mention' | 'review';
  title: string;
  message: string;
  relatedId?: string;
  metadata?: Record<string, any>;
}

export const createNotification = async (params: CreateNotificationParams) => {
  try {
    const { error } = await supabase
      .from('notifications')
      .insert({
        user_id: params.userId,
        type: params.type,
        title: params.title,
        message: params.message,
        related_id: params.relatedId,
        metadata: params.metadata || {},
      });

    if (error) {
      console.error('Error creating notification:', error);
      return { success: false, error };
    }

    return { success: true };
  } catch (error) {
    console.error('Error creating notification:', error);
    return { success: false, error };
  }
};

// Helper functions for common notification types
export const notificationHelpers = {
  like: (userId: string, likerName: string, itemType: 'app' | 'comment', itemTitle: string, relatedId?: string) =>
    createNotification({
      userId,
      type: 'like',
      title: 'New Like',
      message: `${likerName} liked your ${itemType}: "${itemTitle}"`,
      relatedId,
      metadata: { likerName, itemType, itemTitle },
    }),

  comment: (userId: string, commenterName: string, itemTitle: string, relatedId?: string) =>
    createNotification({
      userId,
      type: 'comment',
      title: 'New Comment',
      message: `${commenterName} commented on your app: "${itemTitle}"`,
      relatedId,
      metadata: { commenterName, itemTitle },
    }),

  follow: (userId: string, followerName: string, relatedId?: string) =>
    createNotification({
      userId,
      type: 'follow',
      title: 'New Follower',
      message: `${followerName} started following you`,
      relatedId,
      metadata: { followerName },
    }),

  appApproval: (userId: string, appName: string, relatedId?: string) =>
    createNotification({
      userId,
      type: 'app_approval',
      title: 'App Approved',
      message: `Your app "${appName}" has been approved and is now live!`,
      relatedId,
      metadata: { appName },
    }),

  appRejection: (userId: string, appName: string, reason: string, relatedId?: string) =>
    createNotification({
      userId,
      type: 'app_rejection',
      title: 'App Needs Updates',
      message: `Your app "${appName}" needs some updates. Reason: ${reason}`,
      relatedId,
      metadata: { appName, reason },
    }),

  mention: (userId: string, mentionerName: string, context: string, relatedId?: string) =>
    createNotification({
      userId,
      type: 'mention',
      title: 'You were mentioned',
      message: `${mentionerName} mentioned you in ${context}`,
      relatedId,
      metadata: { mentionerName, context },
    }),

  review: (userId: string, reviewerName: string, appName: string, rating: number, relatedId?: string) =>
    createNotification({
      userId,
      type: 'review',
      title: 'New Review',
      message: `${reviewerName} left a ${rating}-star review on your app "${appName}"`,
      relatedId,
      metadata: { reviewerName, appName, rating },
    }),
};
