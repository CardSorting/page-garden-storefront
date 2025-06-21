# Security Fixes for Supabase Database

This document outlines the security issues identified by the Supabase database linter and the steps taken to resolve them.

## Issues Identified

### 1. Function Search Path Mutable (WARN - SECURITY)
**Problem**: Multiple database functions had mutable search_path, which is a security vulnerability that could allow SQL injection attacks.

**Affected Functions**:
- `public.update_notifications_updated_at`
- `public.update_profile_flag_counts`
- `public.update_follow_counts`
- `public.update_comment_vote_counts`
- `public.has_role`
- `public.get_user_roles`
- `public.update_comment_flag_counts`
- `public.update_review_flag_counts`
- `public.update_conversation_on_message`
- `public.mark_messages_as_read`
- `public.update_app_metrics`
- `public.update_review_metrics`

**Solution**: Created migration `20250621185200-fix-security-warnings.sql` that:
- Adds `SECURITY DEFINER` to all functions
- Sets `search_path = public` to prevent search path manipulation
- Maintains existing function logic while securing them

### 2. Auth OTP Long Expiry (WARN - SECURITY)
**Problem**: OTP expiry is set to more than 1 hour, which exceeds security recommendations.

**Solution Required**: Manual configuration in Supabase Dashboard
1. Go to Supabase Dashboard > Authentication > Settings
2. Under "Email" provider settings
3. Set "OTP expiry" to 3600 seconds (1 hour) or less

### 3. Leaked Password Protection Disabled (WARN - SECURITY)
**Problem**: Password protection against compromised passwords is disabled.

**Solution Required**: Manual configuration in Supabase Dashboard
1. Go to Supabase Dashboard > Authentication > Settings
2. Under "Password Protection" section
3. Enable "Leaked password protection"
4. This will check passwords against HaveIBeenPwned.org database

## How to Apply the Fixes

### Step 1: Setup Supabase Project (if not already done)
If you haven't linked your Supabase project yet:

```bash
# Link to your remote Supabase project
supabase link --project-ref fhffaboliblxqtsklucd

# Or if you want to test locally first, start local development
supabase start
```

### Step 2: Apply Database Migration
Run the migration to fix function security issues:

```bash
# For remote project (recommended for production)
supabase db push

# For local development
supabase db reset

# Or apply the specific migration
supabase migration up --include-all
```

**Note**: The migration file `20250621185200-fix-security-warnings.sql` has been created and will be automatically applied when you run the above commands.

### Step 3: Configure Auth Settings
Since auth settings cannot be changed via SQL migrations, you must manually configure them in the Supabase Dashboard:

1. **Fix OTP Expiry**:
   - Navigate to: Dashboard > Authentication > Settings > Email
   - Change "OTP expiry" from current value to 3600 seconds (1 hour)
   - Click "Save"

2. **Enable Leaked Password Protection**:
   - Navigate to: Dashboard > Authentication > Settings > Password Protection
   - Toggle "Leaked password protection" to enabled
   - Click "Save"

## Verification

After applying the fixes:

1. **Database Functions**: Run the database linter again to verify function security warnings are resolved
2. **Auth Settings**: Check that OTP expiry is ≤ 1 hour and leaked password protection is enabled
3. **Functionality**: Test that all existing functionality still works correctly

## Security Benefits

- **Function Security**: Prevents SQL injection attacks through search path manipulation
- **OTP Security**: Reduces window for OTP-based attacks
- **Password Security**: Prevents users from using known compromised passwords

## References

- [Supabase Database Linter Documentation](https://supabase.com/docs/guides/database/database-linter)
- [Function Search Path Security](https://supabase.com/docs/guides/database/database-linter?lint=0011_function_search_path_mutable)
- [Supabase Security Best Practices](https://supabase.com/docs/guides/platform/going-into-prod#security)
- [Password Security Guide](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection)
