import { AppShell } from "@/components/shared/app-shell";

export default function KaprodiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell role="kaprodi">{children}</AppShell>;
}
