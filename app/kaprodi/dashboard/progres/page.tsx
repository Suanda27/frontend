"use client";

import { PageHeader } from "@/components/shared/page-header";
import { ProgressRail } from "@/components/shared/progress-rail";
import { Card, CardContent } from "@/components/ui/card";
import { mockMahasiswaList } from "@/lib/mock-data";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const stageDistribution = [
  { name: "Pengajuan", count: 12, color: "#0F2A4A" },
  { name: "Bab 1", count: 28, color: "#1E4372" },
  { name: "Bab 2", count: 35, color: "#C9A227" },
  { name: "Bab 3", count: 42, color: "#D98C2B" },
  { name: "Bab 4", count: 22, color: "#1E9E62" },
  { name: "Bab 5", count: 11, color: "#1E9E62" },
  { name: "Sidang", count: 6, color: "#0F2A4A" },
];

export default function ProgresPage() {
  return (
    <>
      <PageHeader
        title="Progres Keseluruhan"
        subtitle="Sebaran tahapan TA seluruh mahasiswa program studi"
      />

      {/* Filter Bar */}
      <Card className="rounded-xl border-slate-200 shadow-sm mb-6">
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-3">
            <select className="h-9 px-3 rounded-lg border border-slate-200 text-sm text-ink bg-white focus:border-navy-600 focus:outline-none">
              <option>Semua Jurusan</option>
              <option>Teknik Informatika</option>
              <option>Sistem Informasi</option>
            </select>
            <select className="h-9 px-3 rounded-lg border border-slate-200 text-sm text-ink bg-white focus:border-navy-600 focus:outline-none">
              <option>Semua Angkatan</option>
              <option>2020</option>
              <option>2021</option>
              <option>2022</option>
            </select>
            <select className="h-9 px-3 rounded-lg border border-slate-200 text-sm text-ink bg-white focus:border-navy-600 focus:outline-none">
              <option>Semua Dosen</option>
              <option>Dr. Ahmad Fauzi</option>
              <option>Dr. Siti Nurhaliza</option>
              <option>Prof. Budi Santoso</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Distribution Chart */}
      <Card className="rounded-xl border-slate-200 shadow-sm mb-6">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold font-display text-ink mb-6">
            Distribusi Mahasiswa Per Tahapan
          </h2>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stageDistribution} barCategoryGap="20%">
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#5B6B82", fontSize: 12 }}
                  axisLine={{ stroke: "#E2E8F0" }}
                />
                <YAxis
                  tick={{ fill: "#5B6B82", fontSize: 12 }}
                  axisLine={{ stroke: "#E2E8F0" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #E2E8F0",
                    borderRadius: "12px",
                    boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
                  }}
                  labelStyle={{ color: "#101827", fontWeight: 600 }}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {stageDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Student List with Progress */}
      <Card className="rounded-xl border-slate-200 shadow-sm">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold font-display text-ink mb-4">
            Detail Per Mahasiswa
          </h2>
          <div className="space-y-3">
            {mockMahasiswaList.map((mhs) => (
              <div
                key={mhs.id}
                className="flex items-center gap-4 p-3 rounded-lg bg-surface"
              >
                <div className="min-w-0 w-48 shrink-0">
                  <p className="text-sm font-medium text-ink truncate">
                    {mhs.nama}
                  </p>
                  <p className="text-[10px] font-data text-muted-text">
                    {mhs.nim} • {mhs.jurusan}
                  </p>
                </div>
                <div className="flex-1">
                  <ProgressRail
                    steps={mhs.progress}
                    variant="horizontal"
                    size="sm"
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </>
  );
}
