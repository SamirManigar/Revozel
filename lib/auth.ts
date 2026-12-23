import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const email = credentials?.email?.trim().toLowerCase();
        const password = credentials?.password;

        // DEMO CREDENTIALS ONLY — replace with Supabase Auth in production
        if (
          (email === 'demo@revozel.com' || email === 'buyer@revozel.com' || email === 'admin@revozel.com') &&
          password === 'password'
        ) {
          if (email === 'admin@revozel.com') {
            return {
              id: 'demo-admin-id',
              name: 'Revozel Admin (Demo)',
              email,
              image: '',
              role: 'Admin',
              storeSlug: 'revozel-demo',
              isVerified: true,
            };
          }
          if (email === 'buyer@revozel.com') {
            return {
              id: 'demo-buyer-id',
              name: 'Sample Buyer (Demo)',
              email,
              image: '',
              role: 'Buyer',
              storeSlug: '',
              isVerified: true,
            };
          }
          return {
            id: 'creator-revozel-demo',
            name: 'Revozel Demo Studio',
            email,
            image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80',
            role: 'Creator',
            storeSlug: 'revozel-demo',
            isVerified: true,
          };
        }
        return null;
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.storeSlug = user.storeSlug;
        token.name = user.name;
        token.image = user.image;
        token.isVerified = user.isVerified;
      }
      return token;
    },

    async session({ session, token }) {
      if (token) {
        session.user = {
          ...session.user,
          id: token.id as string,
          role: token.role as string,
          storeSlug: token.storeSlug as string,
          name: token.name as string,
          image: token.image as string,
          isVerified: token.isVerified as boolean,
        };
      }
      return session;
    },
  },

  pages: {
    signIn: '/login',
  },

  secret: process.env.NEXTAUTH_SECRET || 'revozel-local-demo-secret-do-not-use-in-prod',
};
