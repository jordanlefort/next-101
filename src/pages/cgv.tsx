import axios from "axios"
import ReactMarkDown from "react-markdown"

export default function Cgv({ data }) {
  return (
    <div className="flex h-screen">
      <div className="m-auto w-1/3">
        <h1 className="text-2xl">CGV</h1>
        <ReactMarkDown>{data}</ReactMarkDown>
      </div>
    </div>
  )
}

export async function getStaticProps() {
  const response = await axios.get(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/cgv`
  )

  const cgv = response.data

  return {
    props: {
      data: cgv,
    },
  }
}
