import type { Metadata } from "next";
import { Portfolio } from "@/components/Portfolio";
import { buildMetadata } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  return buildMetadata("es");
}

export default function Home() {
  return <Portfolio locale="es" />;
}
