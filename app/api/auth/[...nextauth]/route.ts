import NextAuth from 'next-auth';
import { DrizzleAdapter } from '@auth/drizzle-adapter';
import GitHubProvider from 'next-auth/providers/github';
import { db } from '../../../db';
import { profiles, userRoles } from '../../../db/schema';
import { eq } from 'drizzle-orm';

const handler = NextAuth({
  adapter: DrizzleAdapter(db),
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async session({ session, user }) {
      if (session.user) {
        // Get user profile and roles
        const profile = await db
          .select()
          .from(profiles)
          .where(eq(profiles.id, user.id))
          .limit(1);

        const roles = await db
          .select()
          .from(userRoles)
          .where(eq(userRoles.userId, user.id));

        session.user.id = user.id;
        session.user.profile = profile[0] || null;
        session.user.roles = roles.map(r => r.role);
      }
      return session;
    },
    async signIn({ user, account, profile }) {
      if (account?.provider === 'github' && profile) {
        // Cast profile to GitHub profile type
        const githubProfile = profile as any;
        
        // Create or update user profile
        await db
          .insert(profiles)
          .values({
            id: user.id,
            username: githubProfile.login,
            fullName: githubProfile.name,
            avatarUrl: githubProfile.avatar_url,
            githubUsername: githubProfile.login,
            githubAvatarUrl: githubProfile.avatar_url,
            githubConnectedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: profiles.id,
            set: {
              username: githubProfile.login,
              fullName: githubProfile.name,
              avatarUrl: githubProfile.avatar_url,
              githubUsername: githubProfile.login,
              githubAvatarUrl: githubProfile.avatar_url,
              githubConnectedAt: new Date(),
              updatedAt: new Date(),
            },
          });
      }
      return true;
    },
  },
  pages: {
    signIn: '/auth',
  },
});

export { handler as GET, handler as POST };
