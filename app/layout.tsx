import type { Metadata } from "next";
import "./globals.css";
import "./editorial.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://chirag-wadhwa-portfolio.heapedatlas128.chatgpt.site"),
  title:"Chirag Wadhwa — Content Strategist & Short-Form Video Editor",
  description:"Independent content strategist and creative video editor helping podcasters, creators and production agencies turn long-form conversations into compelling short-form content.",
  openGraph:{title:"Chirag Wadhwa — Content Strategist & Short-Form Video Editor",description:"Focus is the new Currency. Podcast clipping, content strategy and short-form editing by Chirag Wadhwa.",images:["/assets/hero/share.jpg"],type:"website"},
  twitter:{card:"summary_large_image",title:"Chirag Wadhwa — Content Strategist & Short-Form Video Editor",description:"Short-form strategy, podcast clipping and creative video editing.",images:["/assets/hero/share.jpg"]},
  icons:{icon:"/favicon.svg"}
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><head>
    <link rel="preload" href="/assets/fonts/display.woff" as="font" type="font/woff" crossOrigin="anonymous"/>
    <link rel="preload" href="/assets/fonts/script.woff" as="font" type="font/woff" crossOrigin="anonymous"/>
  </head><body>{children}</body></html>;
}
