"use client";

import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { ProgressRail } from "@/components/shared/progress-rail";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { mockCurrentMahasiswa, mockJadwalBimbingan, mockKomentar } from "@/lib/mock-data";
import {
  BookOpen,
  GraduationCap,
  CalendarDays,
  User,
  Mail,
  Clock,
  MapPin,
  MessageSquare,
} from "lucide-react";

export default function MahasiswaDashboard() {
  const mhs = mockCurrentMahasiswa;
  const dosen = mhs.dosenPembimbing!;

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle={`Selamat datang kembali, ${mhs.nama.split(" ")[0]}!`}
      />

      {/* Identity & Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <StatCard
          title="Status TA"
          value="Aktif"
          subtitle="Bimbingan sedang berjalan"
          icon={GraduationCap}
          iconColor="text-success"
          iconBgColor="bg-success-light"
        />
        <StatCard
          title="Tahap Saat Ini"
          value="Bab 3"
          subtitle="Metodologi Penelitian"
          icon={BookOpen}
          iconColor="text-gold"
          iconBgColor="bg-gold-light"
        />
        <StatCard
          title="Mulai Bimbingan"
          value={mhs.tahunMulaiBimbingan || "-"}
          subtitle="Tahun mulai bimbingan TA"
          icon={CalendarDays}
        />
      </div>

      {/* Identity Card */}
      <Card className="rounded-xl border-slate-200 shadow-sm mb-6">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold font-display text-ink mb-4">
            Informasi Mahasiswa
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <p className="text-[10px] text-muted-text uppercase tracking-widest font-data mb-1">
                Nama Lengkap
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
            <div>
              <p className="text-[10px] text-muted-text uppercase tracking-widest font-data mb-1">
                Status
              </p>
              <StatusBadge status="aktif" />
            </div>
          </div>

          {mhs.judulTA && (
            <>
              <Separator className="my-4" />
              <div>
                <p className="text-[10px] text-muted-text uppercase tracking-widest font-data mb-1">
                  Judul Tugas Akhir
                </p>
                <p className="text-sm font-medium text-ink">{mhs.judulTA}</p>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Progress Rail */}
      <Card className="rounded-xl border-slate-200 shadow-sm mb-6">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold font-display text-ink mb-6">
            Progress Tugas Akhir
          </h2>
          <ProgressRail steps={mhs.progress} variant="horizontal" size="lg" />
        </CardContent>
      </Card>

      {/* Dosen Card + Riwayat */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Dosen Pembimbing */}
        <Card className="rounded-xl border-slate-200 shadow-sm">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold font-display text-ink mb-4">
              Dosen Pembimbing
            </h2>
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-navy-100 flex items-center justify-center shrink-0">
                <User className="w-7 h-7 text-navy-600" />
              </div>
              <div className="space-y-2">
                <div>
                  <p className="text-base font-semibold text-ink">
                    {dosen.nama}
                  </p>
                  <p className="text-xs text-muted-text">{dosen.bidangKeahlian}</p>
                </div>

                <p className="text-sm text-muted-text">{dosen.deskripsi}</p>

                <div className="flex flex-col gap-1.5 mt-3">
                  <div className="flex items-center gap-2 text-xs text-muted-text">
                    <Mail className="w-3.5 h-3.5" />
                    <span className="font-data">{dosen.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-text">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{dosen.jamBimbingan}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Riwayat Bimbingan */}
        <Card className="rounded-xl border-slate-200 shadow-sm">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold font-display text-ink mb-4">
              Jadwal Bimbingan Mendatang
            </h2>
            <div className="space-y-3">
              {mockJadwalBimbingan.map((jadwal) => (
                <div
                  key={jadwal.id}
                  className="flex items-start gap-3 p-3 rounded-lg bg-surface hover:bg-navy-100/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-navy-100 flex items-center justify-center shrink-0">
                    <CalendarDays className="w-5 h-5 text-navy-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-ink">
                      {jadwal.topik}
                    </p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs font-data text-muted-text">
                        {jadwal.tanggal}
                      </span>
                      <span className="text-xs text-muted-text">
                        {jadwal.waktu}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-1 text-xs text-muted-text">
                      <MapPin className="w-3 h-3" />
                      <span>{jadwal.lokasi}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Comments */}
      <Card className="rounded-xl border-slate-200 shadow-sm mt-6">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold font-display text-ink mb-4">
            Komentar Dosen Terbaru
          </h2>
          <div className="space-y-3">
            {mockKomentar.map((komentar) => (
              <div
                key={komentar.id}
                className="flex items-start gap-3 p-3 rounded-lg bg-surface"
              >
                <div className="w-8 h-8 rounded-full bg-navy-100 flex items-center justify-center shrink-0 mt-0.5">
                  <MessageSquare className="w-4 h-4 text-navy-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-ink">
                      {komentar.bab}
                    </span>
                    <span className="text-[10px] font-data text-muted-text">
                      {komentar.tanggal}
                    </span>
                  </div>
                  <p className="text-sm text-muted-text">
                    {komentar.isiKomentar}
                  </p>
                  <p className="text-xs text-muted-text mt-1 font-data">
                    — {komentar.dosenNama}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </>
  );
}
