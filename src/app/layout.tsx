import type { Metadata } from "next";
import "./globals.css";
import { ReactNode } from "react";
import RootProviders from "@/components/providers/RootProviders";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Script from "next/script";
const appName = `${process.env.NEXT_PUBLIC_APP_NAME}`;
export const metadata: Metadata = {
  title: appName,
  description: "Powered by ITPI",
};
export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <RootProviders>
          <TooltipProvider>
            {children}
            <Toaster />
        </TooltipProvider>
        </RootProviders>
      </body>
      <Script
        id="hs-script-loader"
        strategy="afterInteractive"
        src="//js-na2.hs-scripts.com/242161468.js"
      />          
    </html>
  );
}
