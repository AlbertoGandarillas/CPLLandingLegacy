"use client";
import * as React from "react";
import { ReactNode } from "react";
import {
  LogIn,
  Upload,
} from "lucide-react";

import Footer from "@/components/dashboard/Footer";
import { Header } from "@/components/dashboard/Header";

const actionItems = [
  { name: "Upload Your JST", iconName: "upload", href: "https://veteransmapsearch.azurewebsites.net/default.aspx", primary: false, customColor: "bg-blue-500" },
  { name: "Sign into MAP", iconName: "logIn", href: "https://mappingarticulatedpathways.azurewebsites.net/modules/security/login.aspx", primary: true, customColor: "#FFB71C;" },
];

export default function DashboardLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {

  return (
    <div className="flex flex-col min-h-screen">
      <Header actionItems={actionItems} />

      <main className="flex-grow p-6 bg-background">
        {children}
      </main>

      <Footer actionItems={actionItems} />
    </div>
  );
}
