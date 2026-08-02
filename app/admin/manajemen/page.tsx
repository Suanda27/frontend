"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  mockMahasiswaList,
  mockAdminUsers,
  mockKaprodiUsers,
} from "@/lib/mock-data";
import { Plus, Pencil, UserX, KeyRound, Search, User } from "lucide-react";

export default function ManajemenPage() {
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("mahasiswa");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <>
      <PageHeader title="Manajemen Data" subtitle="Kelola data pengguna sistem">
        <Button
          onClick={() => setAddDialogOpen(true)}
          className="bg-navy-900 hover:bg-navy-600 text-white rounded-xl"
        >
          <Plus className="w-4 h-4 mr-2" />
          Tambah Pengguna
        </Button>
      </PageHeader>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-6 bg-surface rounded-xl p-1">
          <TabsTrigger
            value="mahasiswa"
            className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm"
          >
            Mahasiswa ({mockMahasiswaList.length})
          </TabsTrigger>
          <TabsTrigger
            value="admin"
            className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm"
          >
            Admin ({mockAdminUsers.length})
          </TabsTrigger>
          <TabsTrigger
            value="kaprodi"
            className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm"
          >
            Kaprodi ({mockKaprodiUsers.length})
          </TabsTrigger>
        </TabsList>

        {/* Search */}
        <Card className="rounded-xl border-slate-200 shadow-sm mb-4">
          <CardContent className="p-4">
            <div className="relative">
              <Search className="w-4 h-4 text-muted-text absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                placeholder="Cari berdasarkan nama, NIM, atau email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-10 rounded-xl"
              />
            </div>
          </CardContent>
        </Card>

        {/* Mahasiswa Tab */}
        <TabsContent value="mahasiswa">
          <Card className="rounded-xl border-slate-200 shadow-sm">
            <CardContent className="p-6">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="text-[10px] uppercase tracking-widest font-data text-muted-text">
                        Nama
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
                    {mockMahasiswaList.map((mhs) => (
                      <TableRow key={mhs.id} className="hover:bg-surface/50">
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-navy-100 flex items-center justify-center">
                              <User className="w-4 h-4 text-navy-600" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-ink">
                                {mhs.nama}
                              </p>
                              <p className="text-xs text-muted-text font-data">
                                {mhs.email}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm font-data text-ink">
                            {mhs.nim}
                          </span>
                        </TableCell>
                        <TableCell className="text-sm text-ink">
                          {mhs.jurusan}
                        </TableCell>
                        <TableCell>
                          <span className="text-sm font-data text-ink">
                            {mhs.angkatan}
                          </span>
                        </TableCell>
                        <TableCell>
                          <StatusBadge status="aktif" />
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 text-muted-text hover:text-ink"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 text-muted-text hover:text-warning"
                            >
                              <KeyRound className="w-3.5 h-3.5" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 text-muted-text hover:text-danger"
                            >
                              <UserX className="w-3.5 h-3.5" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Admin Tab */}
        <TabsContent value="admin">
          <Card className="rounded-xl border-slate-200 shadow-sm">
            <CardContent className="p-6">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="text-[10px] uppercase tracking-widest font-data text-muted-text">
                        Nama
                      </TableHead>
                      <TableHead className="text-[10px] uppercase tracking-widest font-data text-muted-text">
                        Email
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
                    {mockAdminUsers.map((admin) => (
                      <TableRow key={admin.id} className="hover:bg-surface/50">
                        <TableCell>
                          <p className="text-sm font-medium text-ink">
                            {admin.nama}
                          </p>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm font-data text-ink">
                            {admin.email}
                          </span>
                        </TableCell>
                        <TableCell>
                          <StatusBadge status="aktif" />
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 text-muted-text hover:text-ink"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 text-muted-text hover:text-warning"
                            >
                              <KeyRound className="w-3.5 h-3.5" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Kaprodi Tab */}
        <TabsContent value="kaprodi">
          <Card className="rounded-xl border-slate-200 shadow-sm">
            <CardContent className="p-6">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="text-[10px] uppercase tracking-widest font-data text-muted-text">
                        Nama
                      </TableHead>
                      <TableHead className="text-[10px] uppercase tracking-widest font-data text-muted-text">
                        Email
                      </TableHead>
                      <TableHead className="text-[10px] uppercase tracking-widest font-data text-muted-text">
                        Jurusan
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
                    {mockKaprodiUsers.map((kp) => (
                      <TableRow key={kp.id} className="hover:bg-surface/50">
                        <TableCell>
                          <p className="text-sm font-medium text-ink">
                            {kp.nama}
                          </p>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm font-data text-ink">
                            {kp.email}
                          </span>
                        </TableCell>
                        <TableCell className="text-sm text-ink">
                          {kp.jurusan}
                        </TableCell>
                        <TableCell>
                          <StatusBadge status="aktif" />
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 text-muted-text hover:text-ink"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 text-muted-text hover:text-warning"
                            >
                              <KeyRound className="w-3.5 h-3.5" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Add User Dialog */}
      <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
        <DialogContent className="rounded-2xl sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">
              Tambah Pengguna Baru
            </DialogTitle>
            <DialogDescription>
              Isi data pengguna yang akan ditambahkan ke sistem.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium text-ink">Role</Label>
              <Select>
                <SelectTrigger className="rounded-xl">
                  <SelectValue placeholder="Pilih role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mahasiswa">Mahasiswa</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="kaprodi">Kaprodi</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium text-ink">Nama Lengkap</Label>
              <Input placeholder="Masukkan nama" className="rounded-xl" />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium text-ink">Email</Label>
              <Input
                placeholder="email@universitas.ac.id"
                type="email"
                className="rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium text-ink">Password</Label>
              <Input
                placeholder="Password awal"
                type="password"
                className="rounded-xl"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setAddDialogOpen(false)}
              className="rounded-xl"
            >
              Batal
            </Button>
            <Button
              className="bg-navy-900 hover:bg-navy-600 text-white rounded-xl"
              onClick={() => setAddDialogOpen(false)}
            >
              Tambah Pengguna
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
