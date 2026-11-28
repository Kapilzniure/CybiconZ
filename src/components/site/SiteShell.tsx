import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import PageWrapper from "./PageWrapper";
import { AgencyConcierge } from "@/components/ui/AgencyConcierge";

export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div>
      <Navbar />
      <PageWrapper>{children}</PageWrapper>
      <Footer />
      <AgencyConcierge />
    </div>
  );
}
