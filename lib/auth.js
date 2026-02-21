/**
 * NextAuth.js Configuration
 * 
 * Handles authentication with Google OAuth and Prisma adapter.
 * Uses JWT strategy for sessions.
 */

import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { cookies } from 'next/headers';
import prisma from './prisma';

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(prisma),
  
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
  ],
  
  session: {
    strategy: 'jwt',
  },
  
  callbacks: {
    /**
     * Add user role to JWT token
     */
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.role = user.role;
        token.id = user.id;
      }
      
      if (trigger === 'update' && session?.role) {
        token.role = session.role;
      }
      
      return token;
    },
    
    /**
     * Add role and id to session object
     */
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id;
        session.user.role = token.role;
      }
      return session;
    },
  },
  
  pages: {
    signIn: '/login',
    error: '/login',
  },
  
  events: {
    async createUser({ user }) {
      const cookieStore = await cookies();
      const role = cookieStore.get('pending_role')?.value || 'CUSTOMER';
      
      await prisma.user.update({
        where: { id: user.id },
        data: { role },
      });
      
      // Delete the cookie after use
      cookieStore.delete('pending_role');
    },
  },
});