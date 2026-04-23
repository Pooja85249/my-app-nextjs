import "./globals.css";
import Providers from "./providers";

export const metadata = {
  title: "My App NextJS",
  description: "Client-only Next.js frontend for Nest API",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
