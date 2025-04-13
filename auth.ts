import NextAuth from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/lib/prisma"
import Credentials from "next-auth/providers/credentials"
import GitHub from "next-auth/providers/github"
import Google from "next-auth/providers/google"
import Facebook from "next-auth/providers/facebook"
import { LoginSchema } from "@/lib/zod"
import { compareSync } from "bcrypt-ts"
import type { User } from "next-auth"

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "jwt",
    maxAge: 3600,
  },
  pages: {
    signIn: "/login",
    error: "/register",
  },
  providers: [
    GitHub({
      clientId: process.env.GITHUB_ID as string,
      clientSecret: process.env.GITHUB_SECRET as string,
    }),
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    }),
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials): Promise<User | null> => {
        const validateFields = LoginSchema.safeParse(credentials)

        if (!validateFields.success) {
          return null
        }
        const { email, password } = validateFields.data
        const user = await prisma.user.findUnique({
          where: {
            email,
          },
          include: {
            role: true,
          },
        })
        if (!user || !user?.password) {
          throw new Error("redirect:/register")
        }

        const passwordMatch = compareSync(password, user.password)
        if (!passwordMatch) return null

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          // Don't include the full image URL in the token, just a reference
          image: user.image ? "has_image" : null,
          role: user.role?.name,
          role_id: user.role_id || undefined,
        }
      },
    }),
  ],

  callbacks: {
    jwt: async ({ token, user, trigger, session, account }) => {
      if (user) {
        token.id = user.id
        token.role = user.role
        token.role_id = user.role_id
        // Don't store the full image in the token
        token.has_image = !!user.image
      }
      if (trigger === "update" && session) {
        // Make sure we update all relevant fields from the session
        if (session.user.name) token.name = session.user.name
        if (session.user.email) token.email = session.user.email
        // Don't update the image in the token
      }
      return token
    },
    session: async ({ session, token }) => {
      if (token && session.user) {
        session.user.id = token.id as string
        session.user.role = token.role as string | undefined
        session.user.role_id = token.role_id as string | undefined
        session.user.name = token.name
        session.user.email = token.email as string

        // If user has an image, fetch it from the database when needed
        // instead of storing it in the session
        if (token.has_image) {
          // We'll set image to true to indicate there is an image
          // but we won't store the actual URL in the session
          session.user.image = true as any
        } else {
          session.user.image = null
        }
      }
      return session
    },
    signIn: async ({ user, account, profile }) => {
      // If this is a social login, ensure the user has a role assigned
      if (account && account.provider !== "credentials") {
        try {
          // Check if user exists in database
          const existingUser = await prisma.user.findUnique({
            where: { email: user.email as string },
            include: { role: true },
          })

          // If user exists but doesn't have a role, assign default role
          if (existingUser && !existingUser.role_id) {
            // Find the default role (e.g., "Student")
            const defaultRole = await prisma.role.findFirst({
              where: { name: "Student" },
            })

            if (defaultRole) {
              await prisma.user.update({
                where: { id: existingUser.id },
                data: { role_id: defaultRole.id },
              })
            }
          }

          // If this is a new user, create student profile
          if (!existingUser && user.email) {
            // Find the default role
            const defaultRole = await prisma.role.findFirst({
              where: { name: "Student" },
            })

            if (defaultRole) {
              // Update the user with the role
              const updatedUser = await prisma.user.update({
                where: { email: user.email },
                data: { role_id: defaultRole.id },
              })

              // Generate a unique username
              const username = `student_${Date.now().toString().slice(-6)}`

              // Create student profile
              await prisma.students.create({
                data: {
                  user_id: updatedUser.id,
                  username,
                  name: user.name || "New Student",
                  profile_picture: user.image || null,
                },
              })
            }
          }
        } catch (error) {
          console.error("Error in signIn callback:", error)
        }
      }
      return true
    },
    authorized: async ({ auth }) => {
      return !!auth
    },
  },
})
