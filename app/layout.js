import { Providers } from "./providers";
import "./globals.css";

export const metadata = {
  title: "Multi Landing - Starter",
  description: "Template-driven landing pages",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
