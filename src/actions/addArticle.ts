"use server"

import { updateTag } from "next/cache"
import { redirect } from "next/navigation"
import { ARTICLES_TAG } from '../app/article/page'

export async function addArticle(data: any) {
  const input = {
    description: await data.get('description'),
    author: await data.get('author')
  }

  await fetch(`${process.env.NEXT_PUBLIC_API_URL}/articles`, {
    method: "POST",
    body: JSON.stringify(input)
  })

  updateTag(ARTICLES_TAG)

  redirect('/article')
}