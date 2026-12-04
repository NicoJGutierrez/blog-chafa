"use server"

import { redirect } from "next/navigation"
import { addBlog } from "../services/blogs"
import { revalidatePath } from "next/cache"
import { addLike } from "../services/blogs"
import { auth } from "@/auth"

export const createBlog = async ( 
  prevState: { error: string },
  formData: FormData,
) => {
  const session = await auth()
  if (!session) {
    redirect("/login")
  }
  
  const title = formData.get("title") as string
  const content = formData.get("content") as string
  const url = formData.get("url") as string

  if (!title || title.length < 5) {
    return { error: "Blog title must be at least 5 characters long", values: { title, content, url } }
  }
  if (!content || content.length < 5) {
    return { error: "Blog content must be at least 5 characters long", values: { title, content, url } }
  }
  await addBlog(title, content, url)
  revalidatePath("/blogs")
  redirect("/blogs")
}

export const addBlogLike = async (formData: FormData) => {
  const id = Number(formData.get("id"))
  await addLike(id)
  revalidatePath(`/blogs/${id}`)
  revalidatePath("/blogs")
  
}