"use client";

import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Database, Archive, Shield } from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
  return (
    <>
      <PageHeader
        title="Dashboard Admin"
        subtitle="Kelola pengguna dan data sistem SIMONTA"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Total Mahasiswa" value={206} icon={Users} />
        <StatCard
          title="Admin Aktif"
          value={2}
          icon={Shield}
          iconColor="text-gold"
          iconBgColor="bg-gold-light"
        />
        <StatCard
          title="Kaprodi"
          value={2}
          icon={Database}
          iconColor="text-success"
          iconBgColor="bg-success-light"
        />
        <StatCard
          title="Arsip"
          value={3}
          subtitle="Mahasiswa terarsip"
          icon={Archive}
          iconColor="text-muted-text"
          iconBgColor="bg-gray-100"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link href="/admin/manajemen">
          <Card className="rounded-xl border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-2xl bg-navy-100 flex items-center justify-center mx-auto mb-4">
                <Database className="w-8 h-8 text-navy-600" />
              </div>
              <h2 className="text-xl font-semibold font-display text-ink group-hover:text-navy-600 transition-colors">
                Manajemen Data
              </h2>
              <p className="text-sm text-muted-text mt-2">
                CRUD data Mahasiswa, Admin, dan Kaprodi
              </p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/arsip">
          <Card className="rounded-xl border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-2xl bg-navy-100 flex items-center justify-center mx-auto mb-4">
                <Archive className="w-8 h-8 text-navy-600" />
              </div>
              <h2 className="text-xl font-semibold font-display text-ink group-hover:text-navy-600 transition-colors">
                Arsip Mahasiswa
              </h2>
              <p className="text-sm text-muted-text mt-2">
                Data mahasiswa yang sudah lulus atau nonaktif
              </p>
            </CardContent>
          </Card>
        </Link>
      </div>
    </>
  );
}
