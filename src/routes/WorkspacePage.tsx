import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AppShell } from "../components/layout/AppShell";
import { Stepper } from "../components/layout/Stepper";
import { BusinessProfileForm } from "../components/workspace/BusinessProfileForm";
import { DataUploadPanel } from "../components/workspace/DataUploadPanel";
import { DemoDatasetPanel } from "../components/workspace/DemoDatasetPanel";
import { DisclosureBuilder } from "../components/workspace/DisclosureBuilder";
import { LenderMemoPanel } from "../components/workspace/LenderMemoPanel";
import { PrivateAnalysisPanel } from "../components/workspace/PrivateAnalysisPanel";
import { PrivacyReceipt } from "../components/workspace/PrivacyReceipt";
import { DemoModeBanner } from "../components/workspace/DemoModeBanner";
import { useCapitalPassport } from "../hooks/useCapitalPassport";
import type { WorkspaceStep } from "../hooks/useCapitalPassport";

export function WorkspacePage() {
  const passport = useCapitalPassport();
  const [searchParams] = useSearchParams();
  const [completedSteps, setCompletedSteps] = useState<Set<WorkspaceStep>>(
    new Set(["profile"]),
  );

  // If ?demo=true, jump straight to the analysis step so judges see metrics immediately
  useEffect(() => {
    if (searchParams.get("demo") === "true") {
      passport.loadDemoBusiness();
      passport.setCurrentStep("analysis");
      setCompletedSteps(new Set(["profile", "data", "analysis"]));
    }
    // Run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function advance(from: WorkspaceStep, to: WorkspaceStep) {
    setCompletedSteps((prev) => new Set([...prev, from]));
    passport.setCurrentStep(to);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goTo(step: WorkspaceStep) {
    passport.setCurrentStep(step);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <AppShell>
      {passport.isDemoMode && <DemoModeBanner />}

      <Stepper
        currentStep={passport.currentStep}
        onStepClick={goTo}
        completedSteps={completedSteps}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {passport.currentStep === "profile" && (
          <BusinessProfileForm
            profile={passport.profile}
            onChange={passport.setProfile}
            onNext={() => {
              // Clear demo financial data when user advances from their own profile.
              // Only skip this if the session was explicitly started with ?demo=true.
              if (searchParams.get("demo") !== "true") {
                passport.startFreshPassport();
              }
              advance("profile", "data");
            }}
          />
        )}

        {passport.currentStep === "data" && (
          <div className="max-w-2xl mx-auto space-y-4">
            <DemoDatasetPanel
              profile={passport.profile}
              isUsingDemoData={passport.isUsingDemoData}
              financialMonthsLoaded={passport.monthlyFinancials.length}
              onLoadDemo={passport.loadDemoBusiness}
              onNext={() => advance("data", "analysis")}
            />
            <DataUploadPanel
              onFinancialsLoaded={(data) => {
                if (passport.isUsingDemoData) passport.startFreshPassport();
                passport.setMonthlyFinancials(data);
              }}
              onContactsLoaded={passport.setSensitiveContacts}
              financialMonthCount={passport.monthlyFinancials.length}
              sensitiveContactCount={passport.sensitiveContacts.length}
            />
          </div>
        )}

        {passport.currentStep === "analysis" && (
          <PrivateAnalysisPanel
            metrics={passport.metrics}
            monthlyFinancials={passport.monthlyFinancials}
            ownerReportMarkdown={passport.ownerReportMarkdown}
            isGenerating={passport.isGeneratingOwnerReport}
            error={passport.ownerReportError}
            onGenerate={passport.generateOwnerReport}
            onNext={() => advance("analysis", "disclosure")}
            isDemoMode={passport.isDemoMode}
          />
        )}

        {passport.currentStep === "disclosure" && (
          <DisclosureBuilder
            settings={passport.disclosureSettings}
            onChange={passport.setDisclosureSettings}
            disclosedCount={passport.dataDisclosed.length}
            withheldCount={passport.dataWithheld.length}
            onNext={() => advance("disclosure", "memo")}
            scanResult={passport.scanResult}
            isScanning={passport.isScanning}
            scanError={passport.scanError}
            isDemoMode={passport.isDemoMode}
            onScan={passport.runPrivacyScan}
            onApplyRecommendations={passport.applyAiRecommendations}
          />
        )}

        {passport.currentStep === "memo" && (
          <LenderMemoPanel
            lenderMemoMarkdown={passport.lenderMemoMarkdown}
            isGenerating={passport.isGeneratingMemo}
            error={passport.memoError}
            disclosedCount={passport.dataDisclosed.length}
            withheldCount={passport.dataWithheld.length}
            onGenerate={passport.generateLenderMemo}
            onNext={() => advance("memo", "receipt")}
            isDemoMode={passport.isDemoMode}
            aiAssisted={passport.aiAssisted}
            businessName={passport.profile.businessName}
          />
        )}

        {passport.currentStep === "receipt" && (
          <PrivacyReceipt
            businessName={passport.profile.businessName}
            dataDisclosed={passport.dataDisclosed}
            dataWithheld={passport.dataWithheld}
            isDemoMode={passport.isDemoMode}
            onReset={() => {
              passport.resetWorkspace();
              setCompletedSteps(new Set(["profile"]));
            }}
          />
        )}
      </div>
    </AppShell>
  );
}
