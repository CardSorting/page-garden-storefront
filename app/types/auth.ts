import { DefaultSession, DefaultUser } from 'next-auth';
import { JWT, DefaultJWT } from 'next-auth/jwt';
import { profiles } from '../db/schema';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      profile: typeof profiles.$inferSelect | null;
      roles: string[];
    } & DefaultSession['user'];
  }

  interface User extends DefaultUser {
    id: string;
    profile?: typeof profiles.$inferSelect | null;
    roles?: string[];
  }
}

declare module 'next-auth/jwt' {
  interface JWT extends DefaultJWT {
    id: string;
    profile?: typeof profiles.$inferSelect | null;
    roles?: string[];
  }
}
