import { NextApiRequest, NextApiResponse } from "next";

const users = [
  {
    email: "antoine.artus@vivaticket.com",
    password: "Test1234"
  },
  {
    email: "toine17@gmail.com",
    password: "test123"
  }
]

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === "POST") {
    const body = req.body
    console.log(body)
    const user = users.find(u => u.email === body.email)
    if (!user || user.password !== body.password) res.status(200).json({ message: "credential error", success: false})
    else res.json({message: "bienvenue sur l'app", success: true})
    
  }
  else {
    res.status(405).json({message: "method not allowed", success: false})
  }
}