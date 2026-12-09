import "../globals.css";
import { sans, serif } from "@/lib/fonts";

// Title/description live in each page's metadata, exactly like the original <head>.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" data-theme="dark" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
