"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { FileUpload } from "@/components/shared/file-upload";
import { EmptyState } from "@/components/shared/empty-state";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { mockCurrentMahasiswa } from "@/lib/mock-data";
import { FileText, Send, CheckCircle2, XCircle, Clock } from "lucide-react";

type ViewMode = "form" | "status";

export default function PengajuanPage() {
  const mhs = mockCurrentMahasiswa;
  const [viewMode, setViewMode] = useState<ViewMode>("status");
  const [judulTA, setJudulTA] = useState("Implementasi Machine Learning untuk Prediksi Kelulusan Mahasiswa Berbasis Data Akademik");
  const [deskripsiTA, setDeskripsiTA] = useState("Penelitian ini bertujuan untuk mengembangkan model prediksi kelulusan mahasiswa menggunakan algoritma machine learning berdasarkan data akademik historis.");

  // Mock: show existing application status
  const hasPengajuan = viewMode === "status";

  return (
    <>
      <PageHeader
        title="Pengajuan Dosen Pembimbing"
        subtitle="Ajukan proposal tugas akhir Anda untuk mendapatkan dosen pembimbing"
      />

      {hasPengajuan ? (
        <>
          {/* Current Application Status */}
          <Card className="rounded-xl border-slate-200 shadow-sm mb-6">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold font-display text-ink">
                  Status Pengajuan
                </h2>
                <StatusBadge status="diterima" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] text-muted-text uppercase tracking-widest font-data mb-1">
                      Nama
                    </p>
                    <p className="text-sm font-medium text-ink">{mhs.nama}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-muted-text uppercase tracking-widest font-data mb-1">
                      NIM
                    </p>
                    <p className="text-sm font-data text-ink">{mhs.nim}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-muted-text uppercase tracking-widest font-data mb-1">
                      Jurusan
                    </p>
                    <p className="text-sm font-medium text-ink">{mhs.jurusan}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] text-muted-text uppercase tracking-widest font-data mb-1">
                      Judul Tugas Akhir
                    </p>
                    <p className="text-sm font-medium text-ink">{judulTA}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-muted-text uppercase tracking-widest font-data mb-1">
                      Deskripsi
                    </p>
                    <p className="text-sm text-muted-text">{deskripsiTA}</p>
                  </div>
                </div>
              </div>

              <Separator className="my-4" />

              <div className="flex items-center gap-2 text-sm text-success">
                <CheckCircle2 className="w-4 h-4" />
                <span className="font-medium">
                  Pengajuan Anda telah diterima oleh {mhs.dosenPembimbing?.nama}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Timeline */}
          <Card className="rounded-xl border-slate-200 shadow-sm">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold font-display text-ink mb-4">
                Riwayat Pengajuan
              </h2>
              <div className="space-y-4">
                {[
                  {
                    icon: Send,
                    label: "Pengajuan disubmit",
                    date: "15 Februari 2026",
                    color: "bg-navy-100 text-navy-600",
                  },
                  {
                    icon: Clock,
                    label: "Menunggu review dosen",
                    date: "15 — 18 Februari 2026",
                    color: "bg-warning-light text-warning",
                  },
                  {
                    icon: CheckCircle2,
                    label: "Diterima oleh Dr. Ahmad Fauzi, M.Kom.",
                    date: "18 Februari 2026",
                    color: "bg-success-light text-success",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${item.color}`}
                    >
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-ink">
                        {item.label}
                      </p>
                      <p className="text-xs font-data text-muted-text">
                        {item.date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="mt-4">
            <Button
              variant="outline"
              onClick={() => setViewMode("form")}
              className="text-sm"
            >
              Lihat Form Pengajuan Baru
            </Button>
          </div>
        </>
      ) : (
        /* Pengajuan Form */
        <Card className="rounded-xl border-slate-200 shadow-sm">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold font-display text-ink mb-6">
              Form Pengajuan Baru
            </h2>

            <form className="space-y-5">
              {/* Auto-filled fields */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-xl bg-surface">
                <div>
                  <Label className="text-[10px] text-muted-text uppercase tracking-widest font-data">
                    Nama
                  </Label>
                  <p className="text-sm font-medium text-ink mt-1">{mhs.nama}</p>
                </div>
                <div>
                  <Label className="text-[10px] text-muted-text uppercase tracking-widest font-data">
                    NIM
                  </Label>
                  <p className="text-sm font-data text-ink mt-1">{mhs.nim}</p>
                </div>
                <div>
                  <Label className="text-[10px] text-muted-text uppercase tracking-widest font-data">
                    Jurusan
                  </Label>
                  <p className="text-sm font-medium text-ink mt-1">
                    {mhs.jurusan}
                  </p>
                </div>
              </div>

              <Separator />

              {/* Judul */}
              <div className="space-y-2">
                <Label htmlFor="judul" className="text-sm font-medium text-ink">
                  Judul Tugas Akhir
                </Label>
                <Input
                  id="judul"
                  placeholder="Masukkan judul tugas akhir Anda"
                  value={judulTA}
                  onChange={(e) => setJudulTA(e.target.value)}
                  className="h-11 rounded-xl"
                />
              </div>

              {/* Deskripsi */}
              <div className="space-y-2">
                <Label
                  htmlFor="deskripsi"
                  className="text-sm font-medium text-ink"
                >
                  Deskripsi Tugas Akhir
                </Label>
                <Textarea
                  id="deskripsi"
                  placeholder="Jelaskan secara singkat tentang topik, tujuan, dan metodologi yang akan digunakan"
                  value={deskripsiTA}
                  onChange={(e) => setDeskripsiTA(e.target.value)}
                  className="min-h-[120px] rounded-xl"
                />
              </div>

              {/* File Upload */}
              <FileUpload label="Upload Proposal (PDF/DOC)" />

              {/* Actions */}
              <div className="flex items-center gap-3 pt-2">
                <Button
                  type="button"
                  className="bg-navy-900 hover:bg-navy-600 text-white rounded-xl h-11 px-6"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Kirim Pengajuan
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setViewMode("status")}
                  className="rounded-xl h-11"
                >
                  Kembali
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}
    </>
  );
}
