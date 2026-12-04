"use server"

import { redirect } from "next/navigation"
import bcrypt from "bcryptjs"
import { db } from "../../db"
import { users } from "../../db/schema"
import {getUserByUsername} from "../services/users"

export const registerUser = async (
  prevState: {error: string},
  formData: FormData, 
) => {
  const username = (formData.get("username") as string)?.trim()
  const password = formData.get("password") as string
  const confirmPassword = formData.get("confirmPassword") as string

  if (password !== confirmPassword) {
    return { error: "Passwords do not match", values: { username, password, confirmPassword } }
  }
  if (!username || username.length < 4) {
    return { error: "Username must be at least 4 characters long", values: { username, password, confirmPassword} }
  }
  if (!password || password.length < 4) {
    return { error: "Password must be at least 4 characters long", values: { username, password, confirmPassword } }
  }

  const existingUser = await getUserByUsername(username)
  if (existingUser) {
    return { error: "Username already exists", values: { username, password, confirmPassword } }
  }

  const passwordHash = await bcrypt.hash(password, 10)

  await db.insert(users).values({ username, passwordHash })

  redirect("/login")
}