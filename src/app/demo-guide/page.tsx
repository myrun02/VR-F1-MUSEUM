import PageShell from "@/components/PageShell";
import DemoGuideSection from "@/components/DemoGuideSection";

export default function DemoGuidePage() {
  return (
    <PageShell
      showBackHome
      prevPage={{ href: "/objectives", label: "Objectives" }}
      nextPage={{ href: "/f1-evolution", label: "F1 Evolution" }}
    >
      <DemoGuideSection />
    </PageShell>
  );
}
