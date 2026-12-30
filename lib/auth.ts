import type { NextAuthOptions } from "next-auth";
import DiscordProvider from "next-auth/providers/discord";

export const authOptions: NextAuthOptions = {
  providers: [
    DiscordProvider({
            issuer: "https://discord.com",
      clientId: process.env.DISCORD_CLIENT_ID!,
      clientSecret: process.env.DISCORD_CLIENT_SECRET!,
      authorization: { params: { scope: "identify" } },
    }),
  ],
  session: { strategy: "jwt", maxAge: 60 * 60 * 24 },
  callbacks: {
    jwt({ token, account }) {
      if (account) token.discordId = account.providerAccountId;
      return token;
    },
    session({ session, token }) {
      if (session.user) session.user.id = token.discordId ?? "";
      return session;
    },
  },
};
