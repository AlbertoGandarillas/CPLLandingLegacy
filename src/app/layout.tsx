import type { Metadata } from "next";
import "./globals.css";
import { ReactNode } from "react";
import RootProviders from "@/components/providers/RootProviders";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PostHogProvider } from "./provider";
import { HubSpotProvider } from "@/components/providers/HubSpotProvider";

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
        <PostHogProvider>
          <RootProviders>
            <TooltipProvider>
              {children}
              <Toaster />
              <HubSpotProvider />
            </TooltipProvider>
          </RootProviders>
        </PostHogProvider>
      </body>
    </html>
  );
}
