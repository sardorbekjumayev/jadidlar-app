import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

export const metadata = {
  title: "Jadidlar — Millat uyg'onishining asoschilari",
  description: "XX asr boshida o'zbek xalqining ilm, ma'rifat va ozodlik yo'lidagi kurashini boshlab bergan buyuk siymolar",
};

export default function RootLayout({ children }) {
  return (
    <html lang="uz">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
