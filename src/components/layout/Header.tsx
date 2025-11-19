import Link from "next/link";

export default function Header() {
  return (
    <header>
      <Link href="/">Accueil</Link>
      <Link href="/catalogue">Catalogue</Link>
      <Link href="/cart">Panier</Link>
    </header>
  );
}
