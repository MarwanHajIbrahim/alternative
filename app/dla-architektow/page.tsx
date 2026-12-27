import type { Metadata } from "next";
import StudioPage from "@/components/studio-page";
import { siteUrl } from "../site-url";

export const metadata: Metadata = {
  title: "Dla Architektów",
  alternates: { canonical: new URL("dla-architektow/", siteUrl).href }
};

export default function Page() {
  return (
    <StudioPage current="dla-architektow/">
      <h1 className="home-headline">Dla Architektów</h1>
    </StudioPage>
  );
}
