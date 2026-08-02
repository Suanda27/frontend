"use client";

import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { ProgressRail } from "@/components/shared/progress-rail";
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
import { mockMahasiswaList, mockJadwalBimbingan, mockPengajuanList } from "@/lib/mock-data";
import {
  Users,
  UserCheck,
  UserX,
  CalendarDays,
  MapPin,
  Clock,
} from "lucide-react";

export default function DosenDashboard() {
  const mahasiswaDiterima = mockMahasiswaList.filter(
    (m) => m.status === "aktif"
  );
  const pengajuanMenunggu = mockPengajuanList.filter(
    (p) => p.status === "menunggu"
  );

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="Ringkasan bimbingan dan pengajuan mahasiswa"
      />

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <StatCard
          title="Mahasiswa Bimbingan"
          value={mahasiswaDiterima.length}
          subtitle="Mahasiswa aktif saat ini"
          icon={Users}
          iconColor="text-success"
          iconBgColor="bg-success-light"
        />
        <StatCard
          title="Pengajuan Menunggu"
          value={pengajuanMenunggu.length}
          subtitle="Belum diproses"
          icon={UserCheck}
          iconColor="text-warning"
          iconBgColor="bg-warning-light"
        />
        <StatCard
          title="Ditolak"
          value={1}
          subtitle="Total penolakan"
          icon={UserX}
          iconColor="text-danger"
          iconBgColor="bg-danger-light"
        />
      </div>

      {/* Mahasiswa Bimbingan Table */}
      <Card className="rounded-xl border-slate-200 shadow-sm mb-6">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold font-display text-ink mb-4">
            Mahasiswa Bimbingan Aktif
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
                    Judul TA
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-widest font-data text-muted-text min-w-[300px]">
                    Progress
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mahasiswaDiterima.map((mhs) => (
                  <TableRow
                    key={mhs.id}
                    className="hover:bg-surface/50 cursor-pointer"
                  >
                    <TableCell>
                      <div>
                        <p className="text-sm font-medium text-ink">
                          {mhs.nama}
                        </p>
                        <p className="text-xs text-muted-text">{mhs.jurusan}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm font-data text-ink">
                        {mhs.nim}
                      </span>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm text-ink max-w-[200px] truncate">
                        {mhs.judulTA}
                      </p>
                    </TableCell>
                    <TableCell>
                      <ProgressRail
                        steps={mhs.progress}
                        variant="horizontal"
                        size="sm"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Jadwal Bimbingan */}
      <Card className="rounded-xl border-slate-200 shadow-sm">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold font-display text-ink mb-4">
            Jadwal Bimbingan Mendatang
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {mockJadwalBimbingan.map((jadwal) => (
              <div
                key={jadwal.id}
                className="p-4 rounded-xl bg-surface hover:bg-navy-100/30 transition-colors"
              >
                <p className="text-sm font-semibold text-ink mb-2">
                  {jadwal.topik}
                </p>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-muted-text">
                    <CalendarDays className="w-3.5 h-3.5" />
                    <span className="font-data">{jadwal.tanggal}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-text">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{jadwal.waktu}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-text">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{jadwal.lokasi}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </>
  );
}
