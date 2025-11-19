import Link from "next/link";

const categories = [
  'chaussures',
  'pantalons',
  'pulls',
  'chapeaux'
]

export default function CataloguePage({children}: {children: React.ReactNode}) {
  return (
    <>
      <ul>
        {categories.map(cat => <Link key={cat} href={`/catalogue/${cat}`} className="m-2">{ cat }</Link>)}
      </ul>
      {children}
    </>
  );
}



