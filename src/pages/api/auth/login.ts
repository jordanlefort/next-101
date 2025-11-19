import { NextApiRequest, NextApiResponse } from "next"

const user = [
  {
    email: "laura.aucher@gmail.com",
    password: "A1234",
  },
]

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === "POST") {
    const datas = req.body
    console.log(datas, user)

    if (datas.username !== user[0].email) {
      res.json({ message: "credential error", success: false })
    } else {
      if (datas.password !== user[0].password) {
        res.json({ message: "credential error", success: false })
      } else {
        res.json({ message: "BRavo", success: true })
      }
    }
  }
}
