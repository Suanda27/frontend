"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { mockPengajuanList } from "@/lib/mock-data";
import {
  User,
  FileText,
  CheckCircle2,
  XCircle,
  Eye,
  Download,
} from "lucide-react";

export default function PenerimaanPage() {
  const [selectedPengajuan, setSelectedPengajuan] = useState<string | null>(null);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [rejectTargetId, setRejectTargetId] = useState<string | null>(null);

  const selected = mockPengajuanList.find((p) => p.id === selectedPengajuan);

  return (
    <>
      <PageHeader
        title="Penerimaan Mahasiswa"
        subtitle="Kelola pengajuan bimbingan tugas akhir dari mahasiswa"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* List */}
        <div className="lg:col-span-1 space-y-3">
          <h2 className="text-sm font-medium text-muted-text uppercase tracking-widest font-data mb-2">
            Pengajuan Masuk ({mockPengajuanList.length})
          </h2>

          {mockPengajuanList.map((pengajuan) => (
            <Card
              key={pengajuan.id}
              className={`rounded-xl border-slate-200 shadow-sm cursor-pointer transition-all hover:shadow-md ${
                selectedPengajuan === pengajuan.id
                  ? "ring-2 ring-navy-600 border-navy-600"
                  : ""
              }`}
              onClick={() => setSelectedPengajuan(pengajuan.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-navy-100 flex items-center justify-center">
                      <User className="w-4 h-4 text-navy-600" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink">
                        {pengajuan.mahasiswa.nama}
                      </p>
                      <p className="text-[10px] font-data text-muted-text">
                        {pengajuan.mahasiswa.nim}
                      </p>
                    </div>
                  </div>
                  <StatusBadge status="menunggu" />
                </div>
                <p className="text-xs text-ink truncate">{pengajuan.judulTA}</p>
                <p className="text-[10px] font-data text-muted-text mt-1">
                  {pengajuan.tanggalPengajuan}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Detail */}
        <div className="lg:col-span-2">
          {selected ? (
            <Card className="rounded-xl border-slate-200 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold font-display text-ink">
                    Detail Pengajuan
                  </h2>
                  <StatusBadge status="menunggu" />
                </div>

                {/* Student info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl bg-surface mb-6">
                  <div>
                    <p className="text-[10px] text-muted-text uppercase tracking-widest font-data mb-1">
                      Nama
                    </p>
                    <p className="text-sm font-medium text-ink">
                      {selected.mahasiswa.nama}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-muted-text uppercase tracking-widest font-data mb-1">
                      NIM
                    </p>
                    <p className="text-sm font-data text-ink">
                      {selected.mahasiswa.nim}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-muted-text uppercase tracking-widest font-data mb-1">
                      Jurusan
                    </p>
                    <p className="text-sm font-medium text-ink">
                      {selected.mahasiswa.jurusan}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-muted-text uppercase tracking-widest font-data mb-1">
                      Tanggal Pengajuan
                    </p>
                    <p className="text-sm font-data text-ink">
                      {selected.tanggalPengajuan}
                    </p>
                  </div>
                </div>

                {/* TA Details */}
                <div className="space-y-4 mb-6">
                  <div>
                    <p className="text-[10px] text-muted-text uppercase tracking-widest font-data mb-1">
                      Judul Tugas Akhir
                    </p>
                    <p className="text-base font-semibold text-ink">
                      {selected.judulTA}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-muted-text uppercase tracking-widest font-data mb-1">
                      Deskripsi
                    </p>
                    <p className="text-sm text-muted-text leading-relaxed">
                      {selected.deskripsiTA}
                    </p>
                  </div>
                </div>

                {/* File */}
                <div className="p-4 rounded-xl bg-surface flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-navy-100 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-navy-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-ink">
                        {selected.fileProposal}
                      </p>
                      <p className="text-xs text-muted-text">PDF • 2.4 MB</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="text-xs">
                      <Eye className="w-3.5 h-3.5 mr-1" />
                      Lihat
                    </Button>
                    <Button variant="outline" size="sm" className="text-xs">
                      <Download className="w-3.5 h-3.5 mr-1" />
                      Unduh
                    </Button>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3">
                  <Button className="bg-success hover:bg-success/90 text-white rounded-xl h-11 px-6">
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Terima Mahasiswa
                  </Button>
                  <Button
                    variant="outline"
                    className="border-danger text-danger hover:bg-danger-light rounded-xl h-11 px-6"
                    onClick={() => {
                      setRejectTargetId(selected.id);
                      setRejectDialogOpen(true);
                    }}
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    Tolak
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="rounded-xl border-slate-200 shadow-sm">
              <CardContent className="p-16 text-center">
                <div className="w-16 h-16 rounded-2xl bg-navy-100 flex items-center justify-center mx-auto mb-4">
                  <Eye className="w-8 h-8 text-navy-600 stroke-[1.5]" />
                </div>
                <p className="text-lg font-semibold text-ink">
                  Pilih Pengajuan
                </p>
                <p className="text-sm text-muted-text mt-1">
                  Klik salah satu pengajuan di sebelah kiri untuk melihat detail
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Reject Dialog */}
      <Dialog open={rejectDialogOpen} onOpenChange={setRejectDialogOpen}>
        <DialogContent className="rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-display">Tolak Pengajuan</DialogTitle>
            <DialogDescription>
              Berikan alasan penolakan agar mahasiswa dapat memperbaiki
              pengajuannya.
            </DialogDescription>
          </DialogHeader>
          <Textarea
            placeholder="Tuliskan alasan penolakan..."
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            className="min-h-[100px] rounded-xl"
          />
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setRejectDialogOpen(false)}
              className="rounded-xl"
            >
              Batal
            </Button>
            <Button
              className="bg-danger hover:bg-danger/90 text-white rounded-xl"
              onClick={() => setRejectDialogOpen(false)}
            >
              Tolak Pengajuan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
