import type { Metadata } from "next";

import { Providers } from "@/components/shared/providers";
import { RootChrome } from "@/components/shared/root-chrome";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "AgroPlus | Farm Fresh Grocery Delivery",
  description:
    "India-centric grocery storefront connecting consumers directly with trusted farmers."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <RootChrome>{children}</RootChrome>
        </Providers>
      </body>
    </html>
  );
}
