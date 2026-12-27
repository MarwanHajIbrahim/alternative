import type { Metadata } from "next";
import StudioPage from "@/components/studio-page";
import { siteUrl } from "../site-url";

export const metadata: Metadata = {
  title: "Serwis",
  alternates: { canonical: new URL("serwis/", siteUrl).href }
};

export default function Page() {
  return (
    <StudioPage current="serwis/">
      <h1 className="home-headline">Serwis</h1>
    </StudioPage>
  );
}
