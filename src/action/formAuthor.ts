"use server"
import { redirect, RedirectType } from "next/navigation"

export async function formAuthor(data: FormData) {
  const input = {
    author: data.get("author"),
    description: data.get("description"),
  }

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/articles`,
    {
      method: "POST",
      body: JSON.stringify(input),
    }
  )

  redirect("/article")
}
