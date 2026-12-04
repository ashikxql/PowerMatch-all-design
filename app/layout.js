import Link from "next/link";
import { Logo } from "./ui";
import "./globals.css";

export const metadata = { title: "PowerMatch Design Lab", description: "All PowerMatch design prototypes in one place." };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>
        <header className="top">
          <Link className="brand" href="/">
            <Logo />
            <span className="word">PowerMatch</span>
            <span className="lab">Design Lab</span>
          </Link>
        </header>
        {children}
      </body>
    </html>
  );
}
