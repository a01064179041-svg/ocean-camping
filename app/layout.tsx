import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://ocean-camping-korea.a01050330944.chatgpt.site",
  ),
  title: "오션캠핑 | 쉼을 준비하는 가장 쉬운 방법",
  description: "차종·인원·계절에 맞는 차박 장비를 3분 만에 추천받으세요.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "오션캠핑 | 쉼을 준비하는 가장 쉬운 방법",
    description: "차종·인원·계절 맞춤 차박 장비 추천",
    images: [{ url: "/og.png", width: 1536, height: 1024, alt: "오션캠핑" }],
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "오션캠핑 | 쉼을 준비하는 가장 쉬운 방법",
    description: "차종·인원·계절 맞춤 차박 장비 추천",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>;
}
