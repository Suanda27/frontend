"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { ProgressRail } from "@/components/shared/progress-rail";
import { StatusBadge } from "@/components/shared/status-badge";
import { FileUpload } from "@/components/shared/file-upload";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
  mockCurrentMahasiswa,
  mockJadwalBimbingan,
  mockKomentar,
} from "@/lib/mock-data";
import {
  CalendarDays,
  MapPin,
  Clock,
  Upload,
  MessageSquare,
  User,
  Mail,
  FileText,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

export default function BimbinganPage() {
  const mhs = mockCurrentMahasiswa;
  const dosen = mhs.dosenPembimbing!;
  const [expandedBab, setExpandedBab] = useState<string | null>("Bab 3");
  const [comment, setComment] = useState("");

  return (
    <>
      <PageHeader
        title="Bimbingan"
        subtitle="Kelola progres bimbingan tugas akhir Anda"
      />

      {/* Progress Overview */}
      <Card className="rounded-xl border-slate-200 shadow-sm mb-6">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold font-display text-ink mb-6">
            Progress Bimbingan
          </h2>
          <ProgressRail steps={mhs.progress} variant="horizontal" size="lg" />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main: Per-bab detail */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-semibold font-display text-ink">
            Detail Per Tahap
          </h2>

          {mhs.progress.map((bab) => {
            const isExpanded = expandedBab === bab.name;
            const statusMap: Record<string, "disetujui" | "revisi" | "menunggu-review" | "aktif" | "belum-mengajukan"> = {
              completed: "disetujui",
              revision: "revisi",
              "waiting-review": "menunggu-review",
              active: "aktif",
              pending: "belum-mengajukan",
            };

            return (
              <Card
                key={bab.name}
                className="rounded-xl border-slate-200 shadow-sm overflow-hidden"
              >
                <button
                  onClick={() =>
                    setExpandedBab(isExpanded ? null : bab.name)
                  }
                  className="w-full p-4 flex items-center justify-between hover:bg-surface/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-navy-100 flex items-center justify-center">
                      <FileText className="w-4 h-4 text-navy-600" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-semibold text-ink">
                        {bab.name}
                      </p>
                      {bab.deadline && (
                        <p className="text-xs font-data text-muted-text">
                          Tenggat: {bab.deadline}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <StatusBadge status={statusMap[bab.status]} />
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-muted-text" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-muted-text" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 space-y-4">
                    <Separator />

                    {/* Submitted info */}
                    {bab.submittedAt && (
                      <div className="p-3 rounded-lg bg-surface">
                        <p className="text-xs text-muted-text mb-1">
                          File tersubmit pada{" "}
                          <span className="font-data">{bab.submittedAt}</span>
                        </p>
                        <div className="flex items-center gap-2 text-sm text-ink">
                          <FileText className="w-4 h-4 text-navy-600" />
                          <span className="font-medium">
                            {bab.name.toLowerCase().replace(" ", "_")}_syifa_aulia.pdf
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Comments */}
                    {bab.comment && (
                      <div className="p-3 rounded-lg bg-navy-100/30 border border-navy-100">
                        <div className="flex items-center gap-2 mb-1">
                          <MessageSquare className="w-3.5 h-3.5 text-navy-600" />
                          <span className="text-xs font-medium text-navy-600">
                            Komentar Dosen
                          </span>
                        </div>
                        <p className="text-sm text-ink">{bab.comment}</p>
                      </div>
                    )}

                    {/* Upload for active/revision babs */}
                    {(bab.status === "active" || bab.status === "revision") && (
                      <div className="space-y-3">
                        <FileUpload
                          label={`Upload File ${bab.name}`}
                          accept=".pdf,.doc,.docx"
                        />
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-ink">
                            Catatan (opsional)
                          </label>
                          <Textarea
                            placeholder="Tambahkan catatan untuk dosen..."
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            className="min-h-[80px] rounded-xl"
                          />
                        </div>
                        <Button className="bg-navy-900 hover:bg-navy-600 text-white rounded-xl">
                          <Upload className="w-4 h-4 mr-2" />
                          Submit {bab.name}
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </Card>
            );
          })}
        </div>

        {/* Sidebar: Schedule + Dosen */}
        <div className="space-y-6">
          {/* Jadwal Bimbingan */}
          <Card className="rounded-xl border-slate-200 shadow-sm">
            <CardContent className="p-5">
              <h3 className="text-lg font-semibold font-display text-ink mb-3">
                Jadwal Bimbingan
              </h3>
              <div className="space-y-3">
                {mockJadwalBimbingan.map((jadwal) => (
                  <div
                    key={jadwal.id}
                    className="p-3 rounded-lg bg-surface"
                  >
                    <p className="text-sm font-medium text-ink mb-1">
                      {jadwal.topik}
                    </p>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-muted-text">
                        <CalendarDays className="w-3 h-3" />
                        <span className="font-data">{jadwal.tanggal}</span>
                        <span>{jadwal.waktu}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-text">
                        <MapPin className="w-3 h-3" />
                        <span>{jadwal.lokasi}</span>
                      </div>
                    </div>
                    {jadwal.catatan && (
                      <p className="text-xs text-warning mt-2 font-medium">
                        ⚠ {jadwal.catatan}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Profil Dosen */}
          <Card className="rounded-xl border-slate-200 shadow-sm">
            <CardContent className="p-5">
              <h3 className="text-lg font-semibold font-display text-ink mb-3">
                Dosen Pembimbing
              </h3>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-navy-100 flex items-center justify-center">
                  <User className="w-6 h-6 text-navy-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{dosen.nama}</p>
                  <p className="text-xs text-muted-text">
                    {dosen.bidangKeahlian}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-muted-text">
                  <Mail className="w-3.5 h-3.5" />
                  <span className="font-data">{dosen.email}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-text">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{dosen.jamBimbingan}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
