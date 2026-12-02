import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://chirag-wadhwa-portfolio.heapedatlas128.chatgpt.site"),
  title:"CHIRAG WADHWA — Podcast & Short-Form Video Editor",
  description:"CHIRAG WADHWA helps podcasters, creators and personal brands turn raw footage into high-retention videos through editing, motion graphics and creative storytelling.",
  openGraph:{title:"CHIRAG WADHWA — Video Editor & Motion Designer",description:"Focus is the new Currency. Explore the editing portfolio of Chirag Wadhwa.",images:["/assets/hero/share.jpg"],type:"website"},
  icons:{icon:"/favicon.svg"}
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
