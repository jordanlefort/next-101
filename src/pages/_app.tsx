import Header from "@/components/layout/header"
import { AppProps } from "next/app"
import Script from "next/script"

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Header />
      <Component {...pageProps} />
      <Script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4" />
    </>
  )
}
