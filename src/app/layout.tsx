import Header from "../components/layout/Header";
import "../styles/global.css"
  
export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body>
        <Header></Header>
        { children }
      </body>
    </html>
  );
}
