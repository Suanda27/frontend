"use client";

import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { mockBebanDosen } from "@/lib/mock-data";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
  ReferenceLine,
} from "recharts";
import { User } from "lucide-react";

export default function BebanDosenPage() {
  const chartData = mockBebanDosen.map((d) => ({
    nama: d.nama.split(",")[0].replace("Dr. ", "").replace("Prof. ", ""),
    terisi: d.terisi,
    sisa: d.kuota - d.terisi,
    kuota: d.kuota,
  }));

  return (
    <>
      <PageHeader
        title="Beban Dosen"
        subtitle="Perbandingan jumlah mahasiswa bimbingan antar dosen pembimbing"
      />

      {/* Chart */}
      <Card className="rounded-xl border-slate-200 shadow-sm mb-6">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold font-display text-ink mb-6">
            Bimbingan vs Kapasitas
          </h2>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} barCategoryGap="25%">
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis
                  dataKey="nama"
                  tick={{ fill: "#5B6B82", fontSize: 11 }}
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
                <Legend />
                <Bar
                  dataKey="terisi"
                  name="Mahasiswa Bimbingan"
                  stackId="a"
                  fill="#0F2A4A"
                  radius={[0, 0, 0, 0]}
                />
                <Bar
                  dataKey="sisa"
                  name="Sisa Kapasitas"
                  stackId="a"
                  fill="#E7EDF5"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="rounded-xl border-slate-200 shadow-sm">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold font-display text-ink mb-4">
            Detail Per Dosen
          </h2>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="text-[10px] uppercase tracking-widest font-data text-muted-text">
                    Dosen
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-widest font-data text-muted-text">
                    Bidang Keahlian
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-widest font-data text-muted-text text-center">
                    Terisi
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-widest font-data text-muted-text text-center">
                    Kuota
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-widest font-data text-muted-text">
                    Kapasitas
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockBebanDosen.map((dosen, index) => {
                  const percentage = Math.round(
                    (dosen.terisi / dosen.kuota) * 100
                  );
                  const isFull = dosen.terisi >= dosen.kuota;

                  return (
                    <TableRow key={index} className="hover:bg-surface/50">
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-navy-100 flex items-center justify-center">
                            <User className="w-4 h-4 text-navy-600" />
                          </div>
                          <p className="text-sm font-medium text-ink">
                            {dosen.nama}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm text-muted-text">
                          {dosen.bidang}
                        </span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="text-sm font-bold font-data text-ink">
                          {dosen.terisi}
                        </span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="text-sm font-data text-muted-text">
                          {dosen.kuota}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-2 bg-navy-100 rounded-full overflow-hidden max-w-[120px]">
                            <div
                              className={`h-full rounded-full transition-all ${
                                isFull ? "bg-danger" : percentage > 75 ? "bg-warning" : "bg-success"
                              }`}
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <span
                            className={`text-xs font-data font-medium ${
                              isFull ? "text-danger" : "text-muted-text"
                            }`}
                          >
                            {percentage}%
                          </span>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
