import type { ReactNode } from "react";
import { Header, Footer, NewYearTheme, BuildYourOwnLiveCard } from "@/components/layouts";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <NewYearTheme />
      <main>{children}</main>
      <Footer />
      <BuildYourOwnLiveCard />
    </>
  );
}
