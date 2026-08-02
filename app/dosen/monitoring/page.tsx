"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { ProgressRail } from "@/components/shared/progress-rail";
import { StatusBadge } from "@/components/shared/status-badge";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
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
import { mockMahasiswaList } from "@/lib/mock-data";
import {
  Users,
  AlertTriangle,
  CheckCircle2,
  FileText,
  MessageSquare,
  User,
  ChevronRight,
} from "lucide-react";

export default function MonitoringPage() {
  const [selectedMhs, setSelectedMhs] = useState<string | null>(null);
  const [comment, setComment] = useState("");

  const selected = mockMahasiswaList.find((m) => m.id === selectedMhs);

  const totalRevisi = mockMahasiswaList.filter((m) =>
    m.progress.some((p) => p.status === "revision")
  ).length;

  return (
    <>
      <PageHeader
        title="Monitoring TA"
        subtitle="Pantau progres tugas akhir mahasiswa bimbingan Anda"
      />

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <StatCard
          title="Total Mahasiswa"
          value={mockMahasiswaList.length}
          subtitle="Mahasiswa bimbingan aktif"
          icon={Users}
        />
        <StatCard
          title="Sedang Revisi"
          value={totalRevisi}
          subtitle="Perlu perhatian"
          icon={AlertTriangle}
          iconColor="text-danger"
          iconBgColor="bg-danger-light"
        />
        <StatCard
          title="Hampir Selesai"
          value={1}
          subtitle="Bab 5 atau Sidang"
          icon={CheckCircle2}
          iconColor="text-success"
          iconBgColor="bg-success-light"
        />
      </div>

      {/* Monitoring Table */}
      <Card className="rounded-xl border-slate-200 shadow-sm">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold font-display text-ink mb-4">
            Daftar Mahasiswa Bimbingan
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
                    Status Revisi
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-widest font-data text-muted-text min-w-[300px]">
                    Progress
                  </TableHead>
                  <TableHead className="text-[10px] uppercase tracking-widest font-data text-muted-text">
                    Aksi
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockMahasiswaList.map((mhs) => {
                  const revisionBab = mhs.progress.find(
                    (p) => p.status === "revision"
                  );
                  const activeBab = mhs.progress.find(
                    (p) => p.status === "active" || p.status === "waiting-review"
                  );

                  return (
                    <TableRow
                      key={mhs.id}
                      className="hover:bg-surface/50 cursor-pointer"
                      onClick={() => setSelectedMhs(mhs.id)}
                    >
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-navy-100 flex items-center justify-center">
                            <User className="w-4 h-4 text-navy-600" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-ink">
                              {mhs.nama}
                            </p>
                            <p className="text-xs text-muted-text">
                              {mhs.jurusan}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm font-data text-ink">
                          {mhs.nim}
                        </span>
                      </TableCell>
                      <TableCell>
                        {revisionBab ? (
                          <StatusBadge status="revisi" />
                        ) : activeBab ? (
                          <span className="text-xs text-muted-text">
                            {activeBab.name}
                          </span>
                        ) : (
                          <span className="text-xs text-muted-text">—</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <ProgressRail
                          steps={mhs.progress}
                          variant="horizontal"
                          size="sm"
                        />
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-navy-600 hover:text-navy-900"
                        >
                          Detail
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Detail Sheet */}
      <Sheet open={!!selected} onOpenChange={() => setSelectedMhs(null)}>
        <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
          {selected && (
            <>
              <SheetHeader className="mb-6">
                <SheetTitle className="font-display text-xl">
                  {selected.nama}
                </SheetTitle>
                <SheetDescription>
                  <span className="font-data">{selected.nim}</span> •{" "}
                  {selected.jurusan}
                </SheetDescription>
              </SheetHeader>

              {/* TA Info */}
              <div className="mb-6">
                <p className="text-[10px] text-muted-text uppercase tracking-widest font-data mb-1">
                  Judul TA
                </p>
                <p className="text-sm font-medium text-ink">
                  {selected.judulTA}
                </p>
              </div>

              {/* Progress */}
              <div className="mb-6">
                <p className="text-[10px] text-muted-text uppercase tracking-widest font-data mb-3">
                  Progress
                </p>
                <ProgressRail
                  steps={selected.progress}
                  variant="vertical"
                  size="md"
                />
              </div>

              <Separator className="my-6" />

              {/* Per-bab actions */}
              <div className="space-y-4">
                <p className="text-[10px] text-muted-text uppercase tracking-widest font-data">
                  Review Bab
                </p>

                {selected.progress
                  .filter(
                    (p) =>
                      p.status === "active" ||
                      p.status === "revision" ||
                      p.status === "waiting-review"
                  )
                  .map((bab) => (
                    <Card
                      key={bab.name}
                      className="rounded-xl border-slate-200"
                    >
                      <CardContent className="p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-navy-600" />
                            <span className="text-sm font-semibold text-ink">
                              {bab.name}
                            </span>
                          </div>
                          <StatusBadge
                            status={
                              bab.status === "revision"
                                ? "revisi"
                                : bab.status === "waiting-review"
                                ? "menunggu-review"
                                : "aktif"
                            }
                          />
                        </div>

                        {/* Comment input */}
                        <div className="space-y-2">
                          <Textarea
                            placeholder="Tulis komentar untuk mahasiswa..."
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            className="min-h-[80px] rounded-xl text-sm"
                          />
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              className="bg-danger hover:bg-danger/90 text-white rounded-lg text-xs"
                            >
                              Revisi
                            </Button>
                            <Button
                              size="sm"
                              className="bg-success hover:bg-success/90 text-white rounded-lg text-xs"
                            >
                              Disetujui
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}
