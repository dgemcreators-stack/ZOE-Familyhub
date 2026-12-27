import Link from "next/link";
import { getPublicBranding } from "../lib/brand-settings";

export default async function SiteLogo({ subtitle = "FAMILY HUB" }: { subtitle?: string }) {
  const { logoUrl, offsetX, offsetY, scale } = await getPublicBranding();
  return (
    <Link href="/" className={logoUrl ? "brand brand-with-uploaded-logo" : "brand"} aria-label="ZOE FAMILY HUB home">
      {logoUrl ? (
        <span className="brand-logo-frame"><img className="brand-logo-image" style={{ transform: `translate(${offsetX}px, ${offsetY}px) scale(${scale})`, transformOrigin: "left center" }} src={logoUrl} alt="ZOE FAMILY HUB logo" /></span>
      ) : (
        <><span className="brand-mark" aria-hidden="true">Z</span><span className="brand-name">ZOE<span>{subtitle}</span></span></>
      )}
    </Link>
  );
}
