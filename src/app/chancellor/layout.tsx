import { ReactNode } from "react";
import Header from "@/components/chancellor/Header";
import Footer from "@/components/dashboard/Footer";
import {
  LogIn,
  Upload,
} from "lucide-react";
export default function MainLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const actionItems = [
    { name: "Upload Your JST", icon: Upload, href: "https://veteransmapsearch.azurewebsites.net/default.aspx", primary: false, customColor: "bg-blue-500" },
    { name: "Sign into MAP", icon: LogIn, href: "https://mappingarticulatedpathways.azurewebsites.net/modules/security/login.aspx", primary: true, customColor: "#FFB71C;" },
  ];
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 min-h-screen bg-gradient-to-br from-[#efeff0] via-[#cfcfcf] to-white">
        {children}
      </main>
      <Footer actionItems={actionItems} />
    </div>
  );
}
