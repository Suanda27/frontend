"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { mockArsipMahasiswa } from "@/lib/mock-data";
import { Search, Eye, User, GraduationCap, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ArsipPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArsip, setSelectedArsip] = useState<string | null>(null);

  const selected = mockArsipMahasiswa.find((a) => a.id === selectedArsip);

  const filteredData = mockArsipMahasiswa.filter(
    (a) =>
      a.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.nim.includes(searchQuery) ||
      a.jurusan.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <PageHeader
        title="Arsip Mahasiswa"
        subtitle="Data mahasiswa yang telah menyelesaikan TA atau nonaktif"
      />

      {/* Search & Filter */}
      <Card className="rounded-xl border-slate-200 shadow-sm mb-4">
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-muted-text absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                placeholder="Cari nama, NIM, atau jurusan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-10 rounded-xl"
              />
            </div>
            <select className="h-10 px-3 rounded-xl border border-slate-200 text-sm text-ink bg-white focus:border-navy-600 focus:outline-none">
              <option>Semua Status</option>
              <option>Selesai</option>
              <option>Nonaktif</option>
            </select>
            <select className="h-10 px-3 rounded-xl border border-slate-200 text-sm text-ink bg-white focus:border-navy-600 focus:outline-none">
              <option>Semua Angkatan</option>
              <option>2018</option>
              <option>2019</option>
              <option>2020</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="rounded-xl border-slate-200 shadow-sm">
        <CardContent className="p-6">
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
                    Angkatan
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-widest font-data text-muted-text">
                    Status
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-widest font-data text-muted-text">
                    Aksi
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.map((arsip) => (
                  <TableRow key={arsip.id} className="hover:bg-surface/50">
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-navy-100 flex items-center justify-center">
                          <User className="w-4 h-4 text-navy-600" />
                        </div>
                        <p className="text-sm font-medium text-ink">
                          {arsip.nama}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm font-data text-ink">
                        {arsip.nim}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm text-ink">
                      {arsip.jurusan}
                    </TableCell>
                    <TableCell>
                      <span className="text-sm font-data text-ink">
                        {arsip.angkatan}
                      </span>
                    </TableCell>
                    <TableCell>
                      <StatusBadge
                        status={arsip.status === "selesai" ? "selesai" : "nonaktif"}
                      />
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-navy-600 hover:text-navy-900"
                        onClick={() => setSelectedArsip(arsip.id)}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        Detail
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Detail Sheet */}
      <Sheet open={!!selected} onOpenChange={() => setSelectedArsip(null)}>
        <SheetContent className="w-full sm:max-w-lg">
          {selected && (
            <>
              <SheetHeader className="mb-6">
                <SheetTitle className="font-display text-xl">
                  Detail Riwayat
                </SheetTitle>
                <SheetDescription>
                  Data arsip mahasiswa (read-only)
                </SheetDescription>
              </SheetHeader>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-surface">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-xl bg-navy-100 flex items-center justify-center">
                      <User className="w-6 h-6 text-navy-600" />
                    </div>
                    <div>
                      <p className="text-base font-semibold text-ink">
                        {selected.nama}
                      </p>
                      <p className="text-xs font-data text-muted-text">
                        {selected.nim}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-[10px] text-muted-text uppercase tracking-widest font-data mb-0.5">
                        Jurusan
                      </p>
                      <p className="text-sm text-ink">{selected.jurusan}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-text uppercase tracking-widest font-data mb-0.5">
                        Angkatan
                      </p>
                      <p className="text-sm font-data text-ink">
                        {selected.angkatan}
                      </p>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <p className="text-[10px] text-muted-text uppercase tracking-widest font-data mb-1">
                    Judul TA
                  </p>
                  <p className="text-sm font-medium text-ink">
                    {selected.judulTA}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] text-muted-text uppercase tracking-widest font-data mb-1">
                    Dosen Pembimbing
                  </p>
                  <p className="text-sm text-ink">
                    {selected.dosenPembimbing}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-[10px] text-muted-text uppercase tracking-widest font-data mb-1">
                      Status
                    </p>
                    <StatusBadge
                      status={
                        selected.status === "selesai" ? "selesai" : "nonaktif"
                      }
                    />
                  </div>
                  <div>
                    <p className="text-[10px] text-muted-text uppercase tracking-widest font-data mb-1">
                      Tanggal Selesai
                    </p>
                    <p className="text-sm font-data text-ink">
                      {selected.tanggalSelesai}
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}
