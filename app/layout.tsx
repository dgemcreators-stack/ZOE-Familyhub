import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZOE FAMILY HUB | Learning, Growth & Purpose",
  description: "A centre for learning, spiritual growth, family development and purposeful living."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
