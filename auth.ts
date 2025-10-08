import NextAuth, { DefaultSession } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { AuthService } from "./repositories";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      role: string;
      phone: string;
      status: string;
    } & DefaultSession["user"];
    accessToken: string;
  }

  interface User {
    id: string;
    email: string;
    name: string;
    phone: string;
    role: string;
    status: string;
    accessToken: string;
  }
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Please provide email and password");
        }

        try {
          const response = await AuthService.login({
            email: credentials.email as string,
            password: credentials.password as string,
          });
          if (!response?.data) {
            throw new Error(response.message || "Invalid credentials");
          }
          // Return user data with token
          return {
            id: response.data.user._id,
            email: response.data.user.email,
            name: response.data.user.name ?? "",
            role: response.data.user.role,
            phone: response?.data?.user?.phone,
            status: response.data.user.status ?? "",
            accessToken: response.data.accessToken,
          };
        } catch (error: unknown) {
          console.error("Authorization error:", error);
          const errorMessage =
            error instanceof Error ? error.message : "Authentication failed";
          throw new Error(errorMessage);
        }
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user, trigger, session }) {
      // Initial sign in
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.name = user.name;
        token.role = user.role;
        token.phone = user?.phone;
        token.status = user.status;
        token.accessToken = user.accessToken;
      }

      // Handle session update
      if (trigger === "update" && session) {
        token.name = session.user.name;
        token.email = session.user.email;
      }

      return token;
    },

    async session({ session, token }) {
      // Send properties to the client
      if (token) {
        session.user.id = token.id as string;
        session.user.email = token.email as string;
        session.user.name = token.name as string;
        session.user.role = token.role as string;
        session.user.phone = token.phone as string;
        session.user.status = token.status as string;
        session.accessToken = token.accessToken as string;
      }

      return session;
    },
  },

  pages: {
    signIn: "/login",
    error: "/login",
  },

  session: {
    strategy: "jwt",
    maxAge: 7 * 24 * 60 * 60, // 7 days
  },

  secret: process.env.AUTH_SECRET,

  debug: process.env.NODE_ENV === "development",
});
