import { Suspense } from "react";
import { DashboardShell } from "./dashboard-shell";
import { CardSkeleton, ChartSkeleton } from "@/components/shared/loading-skeleton";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardShell>
      <Suspense fallback={<div className="space-y-6"><CardSkeleton /><ChartSkeleton /></div>}>
        {children}
      </Suspense>
    </DashboardShell>
  );
}
