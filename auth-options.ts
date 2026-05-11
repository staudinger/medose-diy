import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";

export const authOptions: NextAuthOptions = {
	providers: [
		GoogleProvider({
			clientId: process.env.GOOGLE_CLIENT_ID ?? "",
			clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
		}),
	],
	session: {
		strategy: "jwt",
	},
	callbacks: {
		async signIn({ user, account }) {
			if (account?.provider !== "google") {
				return true;
			}

			if (!user.email) {
				return false;
			}

			try {
				//create a function to add signed in user to db and return the user id
				const dbUser = { id: "0" };

				user.id = dbUser.id;
				return true;
			} catch (error) {
				console.error("Error during sign-in callback:", error);
				return true;
			}
		},

		async jwt({ token, user }) {
			if (user?.id) {
				token.id = user.id;
			}
			return token;
		},

		async session({ session, token }) {
			if (session.user && typeof token.id === "string") {
				(session.user as typeof session.user & { id: string }).id =
					token.id;
			}
			return session;
		},
	},
};
