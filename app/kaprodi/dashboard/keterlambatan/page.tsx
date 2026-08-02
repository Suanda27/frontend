"use client";

import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { mockKeterlambatan } from "@/lib/mock-data";
import { AlertTriangle, Clock, User } from "lucide-react";

export default function KeterlambatanPage() {
  return (
    <>
      <PageHeader
        title="Keterlambatan"
        subtitle="Daftar mahasiswa yang melewati target penyelesaian tahapan"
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
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="rounded-xl border-slate-200 shadow-sm border-l-4 border-l-danger">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-danger-light flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-danger" />
            </div>
            <div>
              <p className="text-2xl font-bold font-display text-ink">
                {mockKeterlambatan.length}
              </p>
              <p className="text-xs text-muted-text">Mahasiswa Terlambat</p>
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-xl border-slate-200 shadow-sm border-l-4 border-l-warning">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-warning-light flex items-center justify-center">
              <Clock className="w-5 h-5 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold font-display text-ink">
                25.8
              </p>
              <p className="text-xs text-muted-text">Rata-rata Hari Terlambat</p>
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-xl border-slate-200 shadow-sm border-l-4 border-l-navy-600">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-navy-100 flex items-center justify-center">
              <User className="w-5 h-5 text-navy-600" />
            </div>
            <div>
              <p className="text-2xl font-bold font-display text-ink">3</p>
              <p className="text-xs text-muted-text">Dosen Terdampak</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <Card className="rounded-xl border-slate-200 shadow-sm">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold font-display text-ink mb-4">
            Detail Keterlambatan
          </h2>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="text-[10px] uppercase tracking-widest font-data text-muted-text">
                    Mahasiswa
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-widest font-data text-muted-text">
                    NIM
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-widest font-data text-muted-text">
                    Jurusan
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-widest font-data text-muted-text">
                    Tahap
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-widest font-data text-muted-text">
                    Keterlambatan
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-widest font-data text-muted-text">
                    Dosen Pembimbing
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockKeterlambatan.map((item, index) => (
                  <TableRow key={index} className="hover:bg-surface/50">
                    <TableCell>
                      <p className="text-sm font-medium text-ink">
                        {item.nama}
                      </p>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm font-data text-ink">
                        {item.nim}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-ink">{item.jurusan}</span>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status="terlambat" />
                      <p className="text-xs text-muted-text mt-1">
                        {item.tahap}
                      </p>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`text-sm font-bold font-data ${
                          item.selisihHari > 30
                            ? "text-danger"
                            : item.selisihHari > 14
                            ? "text-warning"
                            : "text-ink"
                        }`}
                      >
                        {item.selisihHari} hari
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-muted-text">
                        {item.dosen}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
