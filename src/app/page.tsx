import { Hero } from "@/components/sections/Hero";
import { ScentNotes } from "@/components/sections/ScentNotes";
import { Collections } from "@/components/sections/Collections";
import { Catalog } from "@/components/sections/Catalog";
import { FragranceFinder } from "@/components/sections/FragranceFinder";
import { SocialProof } from "@/components/sections/SocialProof";
import { ValueProps } from "@/components/sections/ValueProps";
import { StructuredData } from "@/components/seo/StructuredData";

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <Hero />
      <ScentNotes />
      <Collections />
      <Catalog />
      <FragranceFinder />
      <SocialProof />
      <ValueProps />
    </>
  );
}
