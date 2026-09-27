import { notFound } from "next/navigation";
import LightingWorkPage from "@/components/lightingwork/LightingWorkPage";
import { showLightingWork } from "@/lib/siteFlags";

export default function Page() {
  if (!showLightingWork) {
    notFound();
  }

  return <LightingWorkPage />;
}
