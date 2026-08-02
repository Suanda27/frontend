"use client";

import type { Role } from "@/lib/mock-data";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";

interface AppShellProps {
  role: Role;
  children: React.ReactNode;
  userName?: string;
}

const roleUserNames: Record<Role, { name: string; label: string }> = {
  mahasiswa: { name: "Syifa Aulia Rahma", label: "Mahasiswa" },
  dosen: { name: "Dr. Ahmad Fauzi, M.Kom.", label: "Dosen" },
  kaprodi: { name: "Dr. Ir. Susanto, M.T.", label: "Kaprodi" },
  admin: { name: "Admin Utama", label: "Admin" },
};

export function AppShell({ role, children, userName }: AppShellProps) {
  const user = roleUserNames[role];

  return (
    <div className="min-h-screen bg-surface">
      <Sidebar role={role} />

      <div className="lg:ml-64 flex flex-col min-h-screen">
        <Topbar
          userName={userName || user.name}
          userRole={user.label}
        />

        <main className="flex-1 px-4 py-6 lg:px-8 lg:py-8">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
