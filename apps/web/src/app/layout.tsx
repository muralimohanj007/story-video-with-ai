import "@fontsource-variable/manrope";
import "./globals.css";
import { Providers } from "@/providers/providers";
export const metadata = {
  title: "StoryReel AI · Studio home",
  description: "Create educational Reels and Shorts.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
