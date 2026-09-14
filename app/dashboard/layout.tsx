import DashboardShell from "@/components/dashboard/DashboardShell";
import { requirePageSession, workspaceFor } from "@/server/session";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const current = await requirePageSession();
  const workspace = await workspaceFor(current.user.id);
  return <DashboardShell userName={current.user.name} workspaceName={workspace.name} onboardingComplete={workspace.onboarding_complete}>{children}</DashboardShell>;
}
