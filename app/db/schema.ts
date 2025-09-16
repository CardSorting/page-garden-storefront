import { pgTable, text, timestamp, uuid, integer, boolean, json, pgEnum } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Enums
export const appRoleEnum = pgEnum('app_role', ['admin', 'moderator', 'user']);

// Tables
export const profiles = pgTable('profiles', {
  id: uuid('id').primaryKey(),
  username: text('username'),
  fullName: text('full_name'),
  bio: text('bio'),
  avatarUrl: text('avatar_url'),
  githubUsername: text('github_username'),
  githubAvatarUrl: text('github_avatar_url'),
  githubConnectedAt: timestamp('github_connected_at'),
  website: text('website'),
  location: text('location'),
  followerCount: integer('follower_count').default(0),
  followingCount: integer('following_count').default(0),
  flagCount: integer('flag_count').default(0),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const apps = pgTable('apps', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  description: text('description').notNull(),
  category: text('category').notNull(),
  githubUrl: text('github_url').notNull(),
  demoUrl: text('demo_url'),
  iconUrl: text('icon_url'),
  imageUrl: text('image_url'),
  screenshots: text('screenshots').array(),
  technologies: text('technologies').array(),
  mediaUrls: json('media_urls'),
  userId: uuid('user_id').notNull().references(() => profiles.id),
  isFeatured: boolean('is_featured').default(false),
  isHidden: boolean('is_hidden').default(false),
  isApproved: boolean('is_approved').default(true),
  featuredAt: timestamp('featured_at'),
  featuredBy: uuid('featured_by').references(() => profiles.id),
  hiddenAt: timestamp('hidden_at'),
  hiddenBy: uuid('hidden_by').references(() => profiles.id),
  viewCount: integer('view_count').default(0),
  likeCount: integer('like_count').default(0),
  bookmarkCount: integer('bookmark_count').default(0),
  reviewCount: integer('review_count').default(0),
  stars: integer('stars'),
  forks: integer('forks'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const reviews = pgTable('reviews', {
  id: uuid('id').primaryKey().defaultRandom(),
  appId: uuid('app_id').notNull().references(() => apps.id),
  userId: uuid('user_id').notNull().references(() => profiles.id),
  rating: integer('rating').notNull(),
  title: text('title').notNull(),
  content: text('content').notNull(),
  status: text('status'),
  isDeleted: boolean('is_deleted').default(false),
  isFlagged: boolean('is_flagged').default(false),
  flagCount: integer('flag_count').default(0),
  deletedAt: timestamp('deleted_at'),
  deletedBy: uuid('deleted_by').references(() => profiles.id),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const appComments = pgTable('app_comments', {
  id: uuid('id').primaryKey().defaultRandom(),
  appId: uuid('app_id').notNull().references(() => apps.id),
  userId: uuid('user_id').notNull().references(() => profiles.id),
  content: text('content').notNull(),
  isDeleted: boolean('is_deleted').default(false),
  isFlagged: boolean('is_flagged').default(false),
  upvoteCount: integer('upvote_count').default(0),
  downvoteCount: integer('downvote_count').default(0),
  flagCount: integer('flag_count').default(0),
  deletedAt: timestamp('deleted_at'),
  deletedBy: uuid('deleted_by').references(() => profiles.id),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const commentVotes = pgTable('comment_votes', {
  id: uuid('id').primaryKey().defaultRandom(),
  commentId: uuid('comment_id').notNull().references(() => appComments.id),
  userId: uuid('user_id').notNull().references(() => profiles.id),
  voteType: text('vote_type').notNull(), // 'upvote' or 'downvote'
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const commentFlags = pgTable('comment_flags', {
  id: uuid('id').primaryKey().defaultRandom(),
  commentId: uuid('comment_id').notNull().references(() => appComments.id),
  flaggerId: uuid('flagger_id').notNull().references(() => profiles.id),
  reason: text('reason').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const reviewFlags = pgTable('review_flags', {
  id: uuid('id').primaryKey().defaultRandom(),
  reviewId: uuid('review_id').notNull().references(() => reviews.id),
  flaggerId: uuid('flagger_id').notNull().references(() => profiles.id),
  reason: text('reason').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const userRoles = pgTable('user_roles', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => profiles.id),
  role: appRoleEnum('role').notNull(),
  assignedAt: timestamp('assigned_at').defaultNow(),
  assignedBy: uuid('assigned_by').references(() => profiles.id),
});

export const userFollows = pgTable('user_follows', {
  id: uuid('id').primaryKey().defaultRandom(),
  followerId: uuid('follower_id').notNull().references(() => profiles.id),
  followingId: uuid('following_id').notNull().references(() => profiles.id),
  createdAt: timestamp('created_at').defaultNow(),
});

export const userBlocks = pgTable('user_blocks', {
  id: uuid('id').primaryKey().defaultRandom(),
  blockerId: uuid('blocker_id').notNull().references(() => profiles.id),
  blockedUserId: uuid('blocked_user_id').notNull().references(() => profiles.id),
  createdAt: timestamp('created_at').defaultNow(),
});

export const userFlags = pgTable('user_flags', {
  id: uuid('id').primaryKey().defaultRandom(),
  flaggerId: uuid('flagger_id').notNull().references(() => profiles.id),
  flaggedUserId: uuid('flagged_user_id').notNull().references(() => profiles.id),
  reason: text('reason').notNull(),
  details: text('details'),
  status: text('status').notNull().default('pending'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const appInteractions = pgTable('app_interactions', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => profiles.id),
  appId: uuid('app_id').references(() => apps.id),
  interactionType: text('interaction_type').notNull(), // 'view', 'like', 'bookmark'
  createdAt: timestamp('created_at').defaultNow(),
});

export const directMessages = pgTable('direct_messages', {
  id: uuid('id').primaryKey().defaultRandom(),
  senderId: uuid('sender_id').notNull().references(() => profiles.id),
  recipientId: uuid('recipient_id').notNull().references(() => profiles.id),
  content: text('content').notNull(),
  messageType: text('message_type'),
  attachmentUrl: text('attachment_url'),
  isRead: boolean('is_read').default(false),
  isDeletedBySender: boolean('is_deleted_by_sender').default(false),
  isDeletedByRecipient: boolean('is_deleted_by_recipient').default(false),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const messageConversations = pgTable('message_conversations', {
  id: uuid('id').primaryKey().defaultRandom(),
  user1Id: uuid('user1_id').notNull().references(() => profiles.id),
  user2Id: uuid('user2_id').notNull().references(() => profiles.id),
  lastMessageId: uuid('last_message_id').references(() => directMessages.id),
  lastMessageAt: timestamp('last_message_at'),
  user1UnreadCount: integer('user1_unread_count').default(0),
  user2UnreadCount: integer('user2_unread_count').default(0),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const notifications = pgTable('notifications', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => profiles.id),
  type: text('type').notNull(),
  title: text('title').notNull(),
  message: text('message').notNull(),
  metadata: json('metadata'),
  relatedId: uuid('related_id'),
  isRead: boolean('is_read').default(false),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const adminActions = pgTable('admin_actions', {
  id: uuid('id').primaryKey().defaultRandom(),
  adminId: uuid('admin_id').notNull().references(() => profiles.id),
  actionType: text('action_type').notNull(),
  targetType: text('target_type'),
  targetId: uuid('target_id'),
  details: json('details'),
  createdAt: timestamp('created_at').defaultNow(),
});

// Relations
export const profilesRelations = relations(profiles, ({ many }) => ({
  apps: many(apps),
  reviews: many(reviews),
  comments: many(appComments),
  userRoles: many(userRoles),
  followers: many(userFollows, { relationName: 'follower' }),
  following: many(userFollows, { relationName: 'following' }),
  blockedUsers: many(userBlocks, { relationName: 'blocker' }),
  blockedBy: many(userBlocks, { relationName: 'blocked' }),
  sentMessages: many(directMessages, { relationName: 'sender' }),
  receivedMessages: many(directMessages, { relationName: 'recipient' }),
  notifications: many(notifications),
  adminActions: many(adminActions),
}));

export const appsRelations = relations(apps, ({ one, many }) => ({
  owner: one(profiles, {
    fields: [apps.userId],
    references: [profiles.id],
  }),
  featuredByUser: one(profiles, {
    fields: [apps.featuredBy],
    references: [profiles.id],
  }),
  hiddenByUser: one(profiles, {
    fields: [apps.hiddenBy],
    references: [profiles.id],
  }),
  reviews: many(reviews),
  comments: many(appComments),
  interactions: many(appInteractions),
}));

export const reviewsRelations = relations(reviews, ({ one, many }) => ({
  app: one(apps, {
    fields: [reviews.appId],
    references: [apps.id],
  }),
  user: one(profiles, {
    fields: [reviews.userId],
    references: [profiles.id],
  }),
  deletedByUser: one(profiles, {
    fields: [reviews.deletedBy],
    references: [profiles.id],
  }),
  flags: many(reviewFlags),
}));

export const appCommentsRelations = relations(appComments, ({ one, many }) => ({
  app: one(apps, {
    fields: [appComments.appId],
    references: [apps.id],
  }),
  user: one(profiles, {
    fields: [appComments.userId],
    references: [profiles.id],
  }),
  deletedByUser: one(profiles, {
    fields: [appComments.deletedBy],
    references: [profiles.id],
  }),
  votes: many(commentVotes),
  flags: many(commentFlags),
}));

export const commentVotesRelations = relations(commentVotes, ({ one }) => ({
  comment: one(appComments, {
    fields: [commentVotes.commentId],
    references: [appComments.id],
  }),
  user: one(profiles, {
    fields: [commentVotes.userId],
    references: [profiles.id],
  }),
}));

export const commentFlagsRelations = relations(commentFlags, ({ one }) => ({
  comment: one(appComments, {
    fields: [commentFlags.commentId],
    references: [appComments.id],
  }),
  flagger: one(profiles, {
    fields: [commentFlags.flaggerId],
    references: [profiles.id],
  }),
}));

export const reviewFlagsRelations = relations(reviewFlags, ({ one }) => ({
  review: one(reviews, {
    fields: [reviewFlags.reviewId],
    references: [reviews.id],
  }),
  flagger: one(profiles, {
    fields: [reviewFlags.flaggerId],
    references: [profiles.id],
  }),
}));

export const userRolesRelations = relations(userRoles, ({ one }) => ({
  user: one(profiles, {
    fields: [userRoles.userId],
    references: [profiles.id],
  }),
  assignedByUser: one(profiles, {
    fields: [userRoles.assignedBy],
    references: [profiles.id],
  }),
}));

export const userFollowsRelations = relations(userFollows, ({ one }) => ({
  follower: one(profiles, {
    fields: [userFollows.followerId],
    references: [profiles.id],
    relationName: 'follower',
  }),
  following: one(profiles, {
    fields: [userFollows.followingId],
    references: [profiles.id],
    relationName: 'following',
  }),
}));

export const userBlocksRelations = relations(userBlocks, ({ one }) => ({
  blocker: one(profiles, {
    fields: [userBlocks.blockerId],
    references: [profiles.id],
    relationName: 'blocker',
  }),
  blockedUser: one(profiles, {
    fields: [userBlocks.blockedUserId],
    references: [profiles.id],
    relationName: 'blocked',
  }),
}));

export const userFlagsRelations = relations(userFlags, ({ one }) => ({
  flagger: one(profiles, {
    fields: [userFlags.flaggerId],
    references: [profiles.id],
  }),
  flaggedUser: one(profiles, {
    fields: [userFlags.flaggedUserId],
    references: [profiles.id],
  }),
}));

export const appInteractionsRelations = relations(appInteractions, ({ one }) => ({
  user: one(profiles, {
    fields: [appInteractions.userId],
    references: [profiles.id],
  }),
  app: one(apps, {
    fields: [appInteractions.appId],
    references: [apps.id],
  }),
}));

export const directMessagesRelations = relations(directMessages, ({ one }) => ({
  sender: one(profiles, {
    fields: [directMessages.senderId],
    references: [profiles.id],
    relationName: 'sender',
  }),
  recipient: one(profiles, {
    fields: [directMessages.recipientId],
    references: [profiles.id],
    relationName: 'recipient',
  }),
}));

export const messageConversationsRelations = relations(messageConversations, ({ one }) => ({
  user1: one(profiles, {
    fields: [messageConversations.user1Id],
    references: [profiles.id],
  }),
  user2: one(profiles, {
    fields: [messageConversations.user2Id],
    references: [profiles.id],
  }),
  lastMessage: one(directMessages, {
    fields: [messageConversations.lastMessageId],
    references: [directMessages.id],
  }),
}));

export const notificationsRelations = relations(notifications, ({ one }) => ({
  user: one(profiles, {
    fields: [notifications.userId],
    references: [profiles.id],
  }),
}));

export const adminActionsRelations = relations(adminActions, ({ one }) => ({
  admin: one(profiles, {
    fields: [adminActions.adminId],
    references: [profiles.id],
  }),
}));
