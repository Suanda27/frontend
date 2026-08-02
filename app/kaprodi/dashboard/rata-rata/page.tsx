"use client";

import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const trendData = [
  { periode: "2023/1", TI: 9.2, SI: 10.1 },
  { periode: "2023/2", TI: 8.8, SI: 9.5 },
  { periode: "2024/1", TI: 8.5, SI: 9.0 },
  { periode: "2024/2", TI: 8.2, SI: 8.8 },
  { periode: "2025/1", TI: 7.9, SI: 8.5 },
  { periode: "2025/2", TI: 8.1, SI: 8.3 },
  { periode: "2026/1", TI: 8.5, SI: 8.6 },
];

const perAngkatan = [
  { angkatan: "2019", rataRata: "10.2 bulan", total: 48, selesai: 45 },
  { angkatan: "2020", rataRata: "8.8 bulan", total: 52, selesai: 38 },
  { angkatan: "2021", rataRata: "8.5 bulan", total: 56, selesai: 12 },
  { angkatan: "2022", rataRata: "— (ongoing)", total: 50, selesai: 0 },
];

export default function RataRataPage() {
  return (
    <>
      <PageHeader
        title="Rata-rata Penyelesaian"
        subtitle="Tren waktu penyelesaian tugas akhir dari waktu ke waktu"
      />

      {/* Filter */}
      <Card className="rounded-xl border-slate-200 shadow-sm mb-6">
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-3">
            <select className="h-9 px-3 rounded-lg border border-slate-200 text-sm text-ink bg-white focus:border-navy-600 focus:outline-none">
              <option>Semua Jurusan</option>
              <option>Teknik Informatika</option>
              <option>Sistem Informasi</option>
            </select>
            <select className="h-9 px-3 rounded-lg border border-slate-200 text-sm text-ink bg-white focus:border-navy-600 focus:outline-none">
              <option>2 Tahun Terakhir</option>
              <option>3 Tahun Terakhir</option>
              <option>Semua Periode</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Line Chart */}
      <Card className="rounded-xl border-slate-200 shadow-sm mb-6">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold font-display text-ink mb-6">
            Tren Rata-rata Penyelesaian (bulan)
          </h2>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis
                  dataKey="periode"
                  tick={{ fill: "#5B6B82", fontSize: 12 }}
                  axisLine={{ stroke: "#E2E8F0" }}
                />
                <YAxis
                  tick={{ fill: "#5B6B82", fontSize: 12 }}
                  axisLine={{ stroke: "#E2E8F0" }}
                  domain={[6, 12]}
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
                <Legend />
                <Line
                  type="monotone"
                  dataKey="TI"
                  name="Teknik Informatika"
                  stroke="#0F2A4A"
                  strokeWidth={2.5}
                  dot={{ fill: "#0F2A4A", r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="SI"
                  name="Sistem Informasi"
                  stroke="#C9A227"
                  strokeWidth={2.5}
                  dot={{ fill: "#C9A227", r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Per Angkatan */}
      <Card className="rounded-xl border-slate-200 shadow-sm">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold font-display text-ink mb-4">
            Detail Per Angkatan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {perAngkatan.map((item) => (
              <div
                key={item.angkatan}
                className="p-4 rounded-xl bg-surface text-center"
              >
                <p className="text-[10px] text-muted-text uppercase tracking-widest font-data mb-1">
                  Angkatan
                </p>
                <p className="text-2xl font-bold font-display text-ink">
                  {item.angkatan}
                </p>
                <p className="text-lg font-semibold text-navy-600 mt-2">
                  {item.rataRata}
                </p>
                <p className="text-xs text-muted-text mt-1">
                  {item.selesai}/{item.total} mahasiswa selesai
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </>
  );
}
