import PageShell from "@/components/PageShell";
import ObjectivesSection from "@/components/ObjectivesSection";

export default function ObjectivesPage() {
  return (
    <PageShell
      showBackHome
      prevPage={{ href: "/", label: "Home" }}
      nextPage={{ href: "/demo-guide", label: "Try VR Demo" }}
    >
      <ObjectivesSection />
    </PageShell>
  );
}
