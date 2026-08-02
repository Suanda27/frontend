import { AppShell } from "@/components/shared/app-shell";

export default function DosenLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell role="dosen">{children}</AppShell>;
}
