import { WorkspaceChooser } from "@/components/marketing/WorkspaceChooser";

export const metadata = {
  title: "Sign in to HealthOS or BizOS",
  robots: { index: false, follow: true },
};
export default function Page() {
  return <WorkspaceChooser locale="en" />;
}
