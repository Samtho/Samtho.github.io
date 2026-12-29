import type { Metadata } from "next";
import { Portfolio } from "@/components/Portfolio";
import { buildMetadata } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  return buildMetadata("en");
}

export default function EnglishHome() {
  return <Portfolio locale="en" />;
}
