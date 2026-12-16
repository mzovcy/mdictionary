import type { Metadata } from "next";
import { Saira } from "next/font/google";
import "./globals.css";

const saira = Saira({
  variable: "--font-saira",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MDictionary — every word, in your pocket",
  description:
    "Download MDictionary: save your own words, play matching games, swipe flashcards and keep a daily learning streak. Free on the App Store and Google Play.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${saira.variable} h-full antialiased`}>
      <head>
        <noscript>
          <style>{`[data-intro="stage"]{visibility:visible!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
