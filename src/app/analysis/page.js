import analysisServese from "@/serveses/analysisServese";
import Navbar from "@/components/Navbar";
import AnalysisDashboard from "@/components/AnalysisDashboard";
import "@/styles/AnalysisDashboard.css";
import analysisResSchema from "@/responseSchema/analysisResponse";

export default async function AnalysisPage() {
  const bodyResSchema = analysisResSchema();
  const analysisData = (await analysisServese()) || bodyResSchema.parse({});

  return (
    <main>
      <Navbar />
      <AnalysisDashboard analysisData={analysisData || {}} />
    </main>
  );
}
