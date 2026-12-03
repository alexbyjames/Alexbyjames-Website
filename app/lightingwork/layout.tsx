import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lighting Work — Kamboy James",
  description: "Gaffer and lighting portfolio — Kamboy James",
};

export default function LightingWorkLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
