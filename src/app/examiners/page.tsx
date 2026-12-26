import PageShell from "@/components/PageShell";
import ExaminerDetailsSection from "@/components/ExaminerDetailsSection";

export default function ExaminersPage() {
  return (
    <PageShell
      showBackHome
      prevPage={{ href: "/inside-vr", label: "Inside VR" }}
      nextPage={{ href: "/evaluate", label: "Evaluate" }}
    >
      <ExaminerDetailsSection />
    </PageShell>
  );
}
