import PageShell from "@/components/PageShell";
import ScenesShowcaseSection from "@/components/ScenesShowcaseSection";

export default function InsideVRPage() {
  return (
    <PageShell
      showBackHome
      prevPage={{ href: "/f1-evolution", label: "F1 Evolution" }}
      nextPage={{ href: "/examiners", label: "For Examiners" }}
    >
      <ScenesShowcaseSection />
    </PageShell>
  );
}
