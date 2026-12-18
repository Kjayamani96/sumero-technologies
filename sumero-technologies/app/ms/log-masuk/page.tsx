import { WorkspaceChooser } from "@/components/marketing/WorkspaceChooser";

export const metadata = {
  title: "Log masuk ke HealthOS atau BizOS",
  robots: { index: false, follow: true },
};
export default function Page() {
  return <WorkspaceChooser locale="ms" />;
}
