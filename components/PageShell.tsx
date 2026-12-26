import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import type { ReactNode } from "react";

export default function PageShell({ children }: { children: ReactNode }) {
  return <><SiteHeader />{children}<SiteFooter /></>;
}
