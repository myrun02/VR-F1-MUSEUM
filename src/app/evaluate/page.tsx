import PageShell from "@/components/PageShell";
import EvaluationSection from "@/components/EvaluationSection";

export default function EvaluatePage() {
  return (
    <PageShell
      showBackHome
      prevPage={{ href: "/examiners", label: "For Examiners" }}
      nextPage={{ href: "/", label: "Back to Home" }}
    >
      <EvaluationSection />
    </PageShell>
  );
}
