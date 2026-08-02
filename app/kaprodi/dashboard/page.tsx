"use client";

import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { mockAnalyticsStats, mockMahasiswaList } from "@/lib/mock-data";
import { Card, CardContent } from "@/components/ui/card";
import { ProgressRail } from "@/components/shared/progress-rail";
import {
  Users,
  CheckCircle2,
  Clock,
  AlertTriangle,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";

const quickLinks = [
  {
    title: "Progres Keseluruhan",
    description: "Lihat sebaran tahapan TA tiap mahasiswa",
    href: "/kaprodi/dashboard/progres",
    icon: TrendingUp,
    color: "bg-navy-100 text-navy-600",
  },
  {
    title: "Keterlambatan",
    description: "Daftar mahasiswa yang melewati tenggat",
    href: "/kaprodi/dashboard/keterlambatan",
    icon: AlertTriangle,
    color: "bg-danger-light text-danger",
  },
  {
    title: "Rata-rata Penyelesaian",
    description: "Tren waktu penyelesaian per angkatan",
    href: "/kaprodi/dashboard/rata-rata",
    icon: Clock,
    color: "bg-warning-light text-warning",
  },
  {
    title: "Beban Dosen",
    description: "Perbandingan bimbingan antar dosen",
    href: "/kaprodi/dashboard/beban-dosen",
    icon: Users,
    color: "bg-success-light text-success",
  },
];

export default function KaprodiDashboard() {
  return (
    <>
      <PageHeader
        title="Dashboard Analitik"
        subtitle="Pantau progres tugas akhir seluruh mahasiswa program studi"
      />

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Mahasiswa Aktif"
          value={mockAnalyticsStats.totalMahasiswaAktif}
          icon={Users}
        />
        <StatCard
          title="Selesai"
          value={mockAnalyticsStats.totalSelesai}
          icon={CheckCircle2}
          iconColor="text-success"
          iconBgColor="bg-success-light"
        />
        <StatCard
          title="Rata-rata Penyelesaian"
          value={mockAnalyticsStats.rataRataPenyelesaian}
          icon={Clock}
          iconColor="text-warning"
          iconBgColor="bg-warning-light"
        />
        <StatCard
          title="Terlambat"
          value={mockAnalyticsStats.terlambat}
          icon={AlertTriangle}
          iconColor="text-danger"
          iconBgColor="bg-danger-light"
        />
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {quickLinks.map((link) => (
          <Link key={link.href} href={link.href}>
            <Card className="rounded-xl border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group">
              <CardContent className="p-5 flex items-start gap-4">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${link.color}`}
                >
                  <link.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-base font-semibold text-ink group-hover:text-navy-600 transition-colors">
                    {link.title}
                  </p>
                  <p className="text-sm text-muted-text mt-0.5">
                    {link.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Recent Students Overview */}
      <Card className="rounded-xl border-slate-200 shadow-sm">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold font-display text-ink mb-4">
            Ringkasan Progres Mahasiswa Terbaru
          </h2>
          <div className="space-y-4">
            {mockMahasiswaList.slice(0, 4).map((mhs) => (
              <div
                key={mhs.id}
                className="flex items-center gap-4 p-3 rounded-lg hover:bg-surface transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-navy-100 flex items-center justify-center shrink-0">
                  <span className="text-xs font-semibold text-navy-600 font-data">
                    {mhs.nama.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-medium text-ink">{mhs.nama}</p>
                    <span className="text-[10px] font-data text-muted-text">
                      {mhs.nim}
                    </span>
                  </div>
                  <ProgressRail steps={mhs.progress} variant="horizontal" size="sm" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </>
  );
}
