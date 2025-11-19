import axios from "axios";
import ReactMarkdown from "react-markdown"

export default function CGVPage({cgv}: {cgv:any}) {
  return (
    <div className="flex h-screen">
      <div className="m-auto w-1/3">
        <h1 className="text-2xl">Conditions Générales de Vente</h1>
        <ReactMarkdown>{cgv}</ReactMarkdown>
      </div>
    </div>
  );
}

export async function getStaticProps() {
  const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/cgv`)
  const cgv = res.data
  return {
    props: {
      cgv
    }
  }
}
