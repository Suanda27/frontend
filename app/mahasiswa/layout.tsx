import { AppShell } from "@/components/shared/app-shell";

export default function MahasiswaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell role="mahasiswa">{children}</AppShell>;
}
