# Database Migration Guide: Supabase to PostgreSQL + Drizzle ORM + AuthJS

This guide documents the migration from Supabase to PostgreSQL with Drizzle ORM and AuthJS.

## What Has Been Completed

### 1. Drizzle ORM Setup
- ✅ Installed Drizzle ORM and related packages
- ✅ Created database schema (`app/db/schema.ts`) with all tables from Supabase
- ✅ Set up database connection (`app/db/index.ts`)
- ✅ Created Drizzle configuration (`drizzle.config.ts`)
- ✅ Added database scripts to `package.json`

### 2. AuthJS Setup
- ✅ Installed AuthJS and Drizzle adapter
- ✅ Created AuthJS API route (`app/api/auth/[...nextauth]/route.ts`)
- ✅ Set up AuthJS types (`app/types/auth.ts`)
- ✅ Updated AuthContext to use AuthJS instead of Supabase auth
- ✅ Updated providers to include SessionProvider

### 3. Database Service Layer
- ✅ Created `DatabaseService` class (`app/services/database.ts`) with methods for:
  - Apps (get, create, update, track views)
  - Reviews (get, create, delete)
  - Comments (get, create, delete)
  - Profiles (get, update)
  - User roles and permissions
  - User blocks and flags
  - Messages and conversations
  - Notifications

### 4. Updated Hooks
- ✅ Updated `useApps` hook to use DatabaseService
- ✅ Updated `useReviews` hook to use DatabaseService
- ✅ Updated `useComments` hook to use DatabaseService

### 5. Updated Components
- ✅ Updated `EditProfileDialog` to use DatabaseService
- ✅ Updated `DeveloperCard` to use DatabaseService
- ✅ Updated `MessagingDialog` to use DatabaseService

## What Still Needs to Be Done

### 1. Environment Variables
Create a `.env.local` file with:
```env
# Database
DATABASE_URL="REDACTED_SECRET"

# AuthJS
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# GitHub OAuth
GITHUB_CLIENT_ID="your-github-client-id"
GITHUB_CLIENT_SECRET="your-github-client-secret"
```

### 2. Database Migration
Run the database migration:
```bash
npm run db:push
```

### 3. Remaining Components to Update
The following components still need to be updated to use DatabaseService:

- `app/components/profile/FlagCommentDialog.tsx`
- `app/components/admin/users/UsersList.tsx`
- Any other components that import from `@/integrations/supabase/client`

### 4. Remaining Hooks to Update
Check and update any remaining hooks that use Supabase:
- `useMessages`
- `useNotifications`
- `useUserBlocks`
- `useUserFlags`
- `useFollow`
- `useAdminActions`
- `useAppModeration`
- `useCommentModeration`
- `useReviewModeration`
- `useModerationData`
- `useBadges`

### 5. Remove Supabase Dependencies
After migration is complete:
```bash
npm uninstall @supabase/supabase-js
```

### 6. Update Type Imports
Replace any remaining imports of:
```typescript
import { Database } from '@/types/supabase';
```
with:
```typescript
import { apps, profiles, reviews, etc. } from '@/app/db/schema';
```

## Database Schema Changes

The new schema uses camelCase field names instead of snake_case:
- `user_id` → `userId`
- `created_at` → `createdAt`
- `updated_at` → `updatedAt`
- `app_id` → `appId`
- etc.

## Authentication Changes

- AuthJS handles OAuth with GitHub
- User profiles are automatically created/updated on sign-in
- Session includes user profile and roles
- AuthContext now uses `useSession` from AuthJS

## Testing the Migration

1. Set up environment variables
2. Run database migration
3. Test authentication flow
4. Test app creation, reviews, comments
5. Test admin functionality
6. Test messaging system

## Rollback Plan

If issues arise, you can:
1. Revert the git changes
2. Restore Supabase configuration
3. Reinstall Supabase dependencies

## Notes

- The database URL needs proper URL encoding for special characters
- AuthJS requires proper OAuth app setup in GitHub
- Some components may need additional updates for field name changes
- Test thoroughly before deploying to production
