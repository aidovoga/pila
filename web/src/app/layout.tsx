import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {default: "Blueprint Journal", template: "%s | Blueprint Journal"},
  description: "News, ideas, and stories from Blueprint.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
