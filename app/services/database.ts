import { db } from '../db';
import { 
  apps, 
  profiles, 
  reviews, 
  appComments, 
  commentVotes, 
  appInteractions,
  userRoles,
  userFollows,
  userBlocks,
  userFlags,
  directMessages,
  messageConversations,
  notifications,
  adminActions
} from '../db/schema';
import { eq, and, desc, asc, sql, inArray, or } from 'drizzle-orm';

export class DatabaseService {
  // Apps
  static async getApps(includeHidden = false) {
    const baseQuery = db
      .select({
        id: apps.id,
        name: apps.name,
        description: apps.description,
        category: apps.category,
        githubUrl: apps.githubUrl,
        demoUrl: apps.demoUrl,
        iconUrl: apps.iconUrl,
        imageUrl: apps.imageUrl,
        screenshots: apps.screenshots,
        technologies: apps.technologies,
        mediaUrls: apps.mediaUrls,
        userId: apps.userId,
        isFeatured: apps.isFeatured,
        isHidden: apps.isHidden,
        isApproved: apps.isApproved,
        featuredAt: apps.featuredAt,
        featuredBy: apps.featuredBy,
        hiddenAt: apps.hiddenAt,
        hiddenBy: apps.hiddenBy,
        viewCount: apps.viewCount,
        likeCount: apps.likeCount,
        bookmarkCount: apps.bookmarkCount,
        reviewCount: apps.reviewCount,
        stars: apps.stars,
        forks: apps.forks,
        createdAt: apps.createdAt,
        updatedAt: apps.updatedAt,
        owner: {
          id: profiles.id,
          username: profiles.username,
          fullName: profiles.fullName,
          bio: profiles.bio,
          avatarUrl: profiles.avatarUrl,
          githubUsername: profiles.githubUsername,
          githubAvatarUrl: profiles.githubAvatarUrl,
          githubConnectedAt: profiles.githubConnectedAt,
          website: profiles.website,
          location: profiles.location,
          followerCount: profiles.followerCount,
          followingCount: profiles.followingCount,
          flagCount: profiles.flagCount,
          createdAt: profiles.createdAt,
          updatedAt: profiles.updatedAt,
        }
      })
      .from(apps)
      .leftJoin(profiles, eq(apps.userId, profiles.id));

    if (!includeHidden) {
      return await baseQuery
        .where(and(eq(apps.isHidden, false), eq(apps.isApproved, true)))
        .orderBy(desc(apps.createdAt));
    }

    return await baseQuery.orderBy(desc(apps.createdAt));
  }

  static async getAppById(id: string) {
    const result = await db
      .select({
        id: apps.id,
        name: apps.name,
        description: apps.description,
        category: apps.category,
        githubUrl: apps.githubUrl,
        demoUrl: apps.demoUrl,
        iconUrl: apps.iconUrl,
        imageUrl: apps.imageUrl,
        screenshots: apps.screenshots,
        technologies: apps.technologies,
        mediaUrls: apps.mediaUrls,
        userId: apps.userId,
        isFeatured: apps.isFeatured,
        isHidden: apps.isHidden,
        isApproved: apps.isApproved,
        featuredAt: apps.featuredAt,
        featuredBy: apps.featuredBy,
        hiddenAt: apps.hiddenAt,
        hiddenBy: apps.hiddenBy,
        viewCount: apps.viewCount,
        likeCount: apps.likeCount,
        bookmarkCount: apps.bookmarkCount,
        reviewCount: apps.reviewCount,
        stars: apps.stars,
        forks: apps.forks,
        createdAt: apps.createdAt,
        updatedAt: apps.updatedAt,
        owner: {
          id: profiles.id,
          username: profiles.username,
          fullName: profiles.fullName,
          avatarUrl: profiles.avatarUrl,
        }
      })
      .from(apps)
      .leftJoin(profiles, eq(apps.userId, profiles.id))
      .where(eq(apps.id, id))
      .limit(1);

    return result[0] || null;
  }

  static async createApp(appData: typeof apps.$inferInsert) {
    const result = await db
      .insert(apps)
      .values(appData)
      .returning();
    
    return result[0];
  }

  static async updateApp(id: string, appData: Partial<typeof apps.$inferInsert>) {
    const result = await db
      .update(apps)
      .set({ ...appData, updatedAt: new Date() })
      .where(eq(apps.id, id))
      .returning();
    
    return result[0];
  }

  static async trackAppView(appId: string, userId?: string) {
    if (!userId) return;
    
    await db
      .insert(appInteractions)
      .values({
        userId,
        appId,
        interactionType: 'view'
      })
      .onConflictDoNothing();
  }

  // Reviews
  static async getReviewsByAppId(appId: string) {
    const result = await db
      .select({
        id: reviews.id,
        appId: reviews.appId,
        userId: reviews.userId,
        rating: reviews.rating,
        title: reviews.title,
        content: reviews.content,
        status: reviews.status,
        isDeleted: reviews.isDeleted,
        isFlagged: reviews.isFlagged,
        flagCount: reviews.flagCount,
        deletedAt: reviews.deletedAt,
        deletedBy: reviews.deletedBy,
        createdAt: reviews.createdAt,
        updatedAt: reviews.updatedAt,
        reviewer: {
          id: profiles.id,
          username: profiles.username,
          fullName: profiles.fullName,
          avatarUrl: profiles.avatarUrl,
        }
      })
      .from(reviews)
      .leftJoin(profiles, eq(reviews.userId, profiles.id))
      .where(eq(reviews.appId, appId))
      .orderBy(desc(reviews.createdAt));

    return result;
  }

  static async createReview(reviewData: typeof reviews.$inferInsert) {
    const result = await db
      .insert(reviews)
      .values(reviewData)
      .onConflictDoUpdate({
        target: [reviews.userId, reviews.appId],
        set: {
          rating: reviewData.rating,
          title: reviewData.title,
          content: reviewData.content,
          updatedAt: new Date()
        }
      })
      .returning();
    
    return result[0];
  }

  static async deleteReview(id: string, userId: string) {
    await db
      .delete(reviews)
      .where(and(eq(reviews.id, id), eq(reviews.userId, userId)));
  }

  // Comments
  static async getCommentsByAppId(appId: string) {
    const result = await db
      .select({
        id: appComments.id,
        appId: appComments.appId,
        userId: appComments.userId,
        content: appComments.content,
        isDeleted: appComments.isDeleted,
        isFlagged: appComments.isFlagged,
        upvoteCount: appComments.upvoteCount,
        downvoteCount: appComments.downvoteCount,
        flagCount: appComments.flagCount,
        deletedAt: appComments.deletedAt,
        deletedBy: appComments.deletedBy,
        createdAt: appComments.createdAt,
        updatedAt: appComments.updatedAt,
        commenter: {
          id: profiles.id,
          username: profiles.username,
          fullName: profiles.fullName,
          avatarUrl: profiles.avatarUrl,
        }
      })
      .from(appComments)
      .leftJoin(profiles, eq(appComments.userId, profiles.id))
      .where(and(eq(appComments.appId, appId), eq(appComments.isDeleted, false)))
      .orderBy(desc(appComments.createdAt));

    return result;
  }

  static async createComment(commentData: typeof appComments.$inferInsert) {
    const result = await db
      .insert(appComments)
      .values(commentData)
      .returning();
    
    return result[0];
  }

  static async deleteComment(id: string, userId: string) {
    await db
      .delete(appComments)
      .where(and(eq(appComments.id, id), eq(appComments.userId, userId)));
  }

  // Profiles
  static async getProfileById(id: string) {
    const result = await db
      .select()
      .from(profiles)
      .where(eq(profiles.id, id))
      .limit(1);

    return result[0] || null;
  }

  static async updateProfile(id: string, profileData: Partial<typeof profiles.$inferInsert>) {
    const result = await db
      .update(profiles)
      .set({ ...profileData, updatedAt: new Date() })
      .where(eq(profiles.id, id))
      .returning();
    
    return result[0];
  }

  // User Roles
  static async getUserRoles(userId: string) {
    const result = await db
      .select()
      .from(userRoles)
      .where(eq(userRoles.userId, userId));

    return result.map(r => r.role);
  }

  static async hasRole(userId: string, role: string) {
    const result = await db
      .select()
      .from(userRoles)
      .where(and(eq(userRoles.userId, userId), eq(userRoles.role, role as any)))
      .limit(1);

    return result.length > 0;
  }

  // User Blocks
  static async isUserBlocked(blockerId: string, blockedUserId: string) {
    const result = await db
      .select()
      .from(userBlocks)
      .where(and(eq(userBlocks.blockerId, blockerId), eq(userBlocks.blockedUserId, blockedUserId)))
      .limit(1);

    return result.length > 0;
  }

  static async getBlockedUsers(userId: string) {
    const result = await db
      .select({
        blockedUserId: userBlocks.blockedUserId
      })
      .from(userBlocks)
      .where(eq(userBlocks.blockerId, userId));

    return result.map(r => r.blockedUserId);
  }

  // Messages
  static async getConversations(userId: string) {
    const result = await db
      .select()
      .from(messageConversations)
      .where(or(eq(messageConversations.user1Id, userId), eq(messageConversations.user2Id, userId)))
      .orderBy(desc(messageConversations.lastMessageAt));

    return result;
  }

  static async getMessages(conversationId: string) {
    const result = await db
      .select()
      .from(directMessages)
      .where(eq(directMessages.id, conversationId))
      .orderBy(asc(directMessages.createdAt));

    return result;
  }

  // Notifications
  static async getNotifications(userId: string) {
    const result = await db
      .select()
      .from(notifications)
      .where(eq(notifications.userId, userId))
      .orderBy(desc(notifications.createdAt));

    return result;
  }

  static async markNotificationAsRead(id: string) {
    await db
      .update(notifications)
      .set({ isRead: true, updatedAt: new Date() })
      .where(eq(notifications.id, id));
  }
}
