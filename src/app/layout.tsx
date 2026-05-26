import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Libre_Baskerville } from "next/font/google";



export const metadata: Metadata = {
  title: 'Shaan Juice Center | Fresh & Healthy Juices',
  description: 'Experience pure, refreshing juices crafted from the finest, freshest fruits at Shaan Juice Center. Your daily dose of health and happiness.',
  keywords: ["juice center, fresh juice, healthy drinks, fruit juice, natural beverages, Shaan Juice"],
  openGraph: {
    "title": "Shaan Juice Center | Fresh & Healthy Juices",
    "description": "Experience pure, refreshing juices crafted from the finest, freshest fruits at Shaan Juice Center. Your daily dose of health and happiness.",
    "url": "https://shaanjuicecenter.com",
    "siteName": "Shaan Juice Center",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/fruit-splash-illustration-with-juice_23-2151900052.jpg",
        "alt": "Fresh fruit juices"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Shaan Juice Center | Fresh & Healthy Juices",
    "description": "Experience pure, refreshing juices crafted from the finest, freshest fruits at Shaan Juice Center. Your daily dose of health and happiness.",
    "images": [
      "http://img.b2bpic.net/free-photo/fruit-splash-illustration-with-juice_23-2151900052.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${libreBaskerville.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
