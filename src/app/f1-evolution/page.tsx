import PageShell from "@/components/PageShell";
import F1EvolutionSection from "@/components/F1EvolutionSection";

export default function F1EvolutionPage() {
  return (
    <PageShell
      showBackHome
      prevPage={{ href: "/demo-guide", label: "Try VR Demo" }}
      nextPage={{ href: "/inside-vr", label: "Inside VR" }}
    >
      <F1EvolutionSection />
    </PageShell>
  );
}
