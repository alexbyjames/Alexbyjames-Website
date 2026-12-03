import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Anya Hindmarch — Kamboy James",
  description: "Anya Hindmarch cinematography — Kamboy James",
};

export default function AnyaHindmarchLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
