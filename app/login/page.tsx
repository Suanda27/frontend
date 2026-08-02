"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  Eye,
  EyeOff,
  LogIn,
  AlertCircle,
  Users,
  BarChart3,
  Shield,
  ChevronDown,
  Check,
  User,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import type { Role } from "@/lib/mock-data";

/* ============================================================
   Premium Role Dropdown Component
   ============================================================ */

const ROLES = [
  {
    id: "mahasiswa",
    label: "Mahasiswa",
    desc: "Login Mahasiswa",
    icon: GraduationCap,
    color: "text-blue-500",
    bgHover: "hover:bg-blue-500/10",
    bgActive: "bg-blue-500/10 border-blue-500/20",
  },
  {
    id: "dosen",
    label: "Dosen Pembimbing",
    desc: "Login Dosen",
    icon: Users,
    color: "text-emerald-500",
    bgHover: "hover:bg-emerald-500/10",
    bgActive: "bg-emerald-500/10 border-emerald-500/20",
  },
  {
    id: "kaprodi",
    label: "Kaprodi",
    desc: "Login Ketua Program Studi",
    icon: BarChart3,
    color: "text-amber-500",
    bgHover: "hover:bg-amber-500/10",
    bgActive: "bg-amber-500/10 border-amber-500/20",
  },
  {
    id: "admin",
    label: "Admin",
    desc: "Administrator Sistem",
    icon: Shield,
    color: "text-violet-500",
    bgHover: "hover:bg-violet-500/10",
    bgActive: "bg-violet-500/10 border-violet-500/20",
  },
];

function PremiumRoleDropdown({
  value,
  onChange,
}: {
  value: Role | "";
  onChange: (r: Role) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedRole = ROLES.find((r) => r.id === value);

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full h-14 rounded-2xl border-2 flex items-center justify-between px-4 cursor-pointer transition-all duration-300 ${isOpen
            ? "border-navy-600 bg-white ring-4 ring-navy-600/10 shadow-lg shadow-navy-600/5"
            : selectedRole
              ? `border-slate-200 bg-white shadow-sm hover:border-slate-300`
              : "border-slate-200 bg-white shadow-sm hover:border-slate-300"
          }`}
      >
        {selectedRole ? (
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center bg-white border border-slate-100 shadow-sm ${selectedRole.color}`}>
              <selectedRole.icon className="w-4 h-4" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-sm font-semibold text-ink leading-tight">
                {selectedRole.label}
              </span>
              <span className="text-[10px] text-muted-text font-data">
                {selectedRole.desc}
              </span>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100">
              <User className="w-4 h-4 text-slate-400" />
            </div>
            <span className="text-sm font-medium text-muted-text">Pilih Role Akun</span>
          </div>
        )}
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "backOut" }}
          className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center shrink-0"
        >
          <ChevronDown className="w-4 h-4 text-slate-500" />
        </motion.div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-[calc(100%+8px)] left-0 w-full bg-white/80 backdrop-blur-xl border border-slate-200 rounded-2xl shadow-2xl p-2 z-50 overflow-hidden"
          >
            {ROLES.map((role, idx) => {
              const isSelected = value === role.id;
              return (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={role.id}
                  onClick={() => {
                    onChange(role.id as Role);
                    setIsOpen(false);
                  }}
                  className={`relative flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-300 ${isSelected ? role.bgActive : role.bgHover
                    }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center bg-white shadow-sm transition-transform duration-300 ${isSelected ? "scale-110" : "scale-100"
                      } ${role.color}`}
                  >
                    <role.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 flex flex-col text-left">
                    <span className="text-sm font-semibold text-ink leading-tight">
                      {role.label}
                    </span>
                    <span className="text-xs text-muted-text">
                      {role.desc}
                    </span>
                  </div>
                  {isSelected && (
                    <motion.div
                      layoutId="check-icon"
                      className={`w-6 h-6 rounded-full bg-white shadow-sm flex items-center justify-center ${role.color}`}
                    >
                      <Check className="w-3.5 h-3.5" />
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================================================
   Login Page
   ============================================================ */

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<Role | "">("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!role) {
      setError("Silakan pilih role Anda terlebih dahulu.");
      return;
    }
    if (!identifier.trim()) {
      setError("NIM atau NIK tidak boleh kosong.");
      return;
    }
    if (!password) {
      setError("Password tidak boleh kosong.");
      return;
    }

    setLoading(true);
    
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Gagal masuk. Periksa kembali kredensial Anda.");
        setLoading(false);
        return;
      }

      // Check if chosen role matches actual user role
      if (data.user.role !== role) {
        setError("Role yang dipilih tidak sesuai dengan akun Anda.");
        setLoading(false);
        // We still log them out in backend implicitly since we redirect away,
        // but it's better to log them out or just rely on middleware
        await fetch("/api/auth/logout", { method: "POST" });
        return;
      }

      router.push(`/${role}/dashboard`);
    } catch (err) {
      setError("Terjadi kesalahan pada server. Coba lagi nanti.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-navy-900 p-4 relative overflow-hidden">
      {/* Premium Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-[30%] -right-[10%] w-[700px] h-[700px] bg-gold/10 rounded-full blur-[150px] animate-pulse" />
        <div
          className="absolute -bottom-[40%] -left-[20%] w-[800px] h-[800px] bg-navy-500/20 rounded-full blur-[180px] animate-pulse"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[440px] relative z-10"
      >
        <div className="bg-white/95 backdrop-blur-3xl rounded-[2rem] shadow-2xl shadow-black/40 border border-white/20 p-8 sm:p-10">

          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 20 }}
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-navy-900 to-navy-700 flex items-center justify-center mx-auto mb-5 shadow-xl shadow-navy-900/30"
            >
              <GraduationCap className="w-8 h-8 text-gold" />
            </motion.div>
            <h1 className="text-3xl font-bold font-display text-ink tracking-tight mb-2">
              Selamat Datang
            </h1>
            <p className="text-sm text-muted-text">
              Silakan login ke platform <strong className="text-navy-900">SIMONTA</strong>
            </p>
          </div>

          {/* Error Alert */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                animate={{ opacity: 1, height: "auto", marginBottom: 20 }}
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                className="overflow-hidden"
              >
                <div className="flex items-center gap-3 text-danger text-sm bg-danger/10 border border-danger/20 rounded-xl px-4 py-3">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span className="font-medium">{error}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Role Custom Dropdown */}
            <div className="space-y-2">
              <Label className="text-xs font-semibold text-muted-text uppercase tracking-widest font-data">
                Pilih Role Anda
              </Label>
              <PremiumRoleDropdown value={role} onChange={setRole} />
            </div>

            {/* NIM / NIK */}
            <div className="space-y-2">
              <Label htmlFor="identifier" className="text-xs font-semibold text-muted-text uppercase tracking-widest font-data">
                NIM / NIK
              </Label>
              <Input
                id="identifier"
                type="text"
                placeholder="Masukkan NIM atau NIK Anda"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="h-14 rounded-2xl border-2 border-slate-200 focus:border-navy-600 focus:ring-navy-600/10 text-base font-medium px-4 transition-all"
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-xs font-semibold text-muted-text uppercase tracking-widest font-data">
                  Password
                </Label>
                <a href="#" className="text-xs font-medium text-navy-600 hover:text-navy-900 transition-colors">
                  Lupa password?
                </a>
              </div>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Masukkan kata sandi"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-14 rounded-2xl border-2 border-slate-200 focus:border-navy-600 focus:ring-navy-600/10 text-base font-medium pl-4 pr-12 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-navy-600 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full h-14 rounded-2xl bg-navy-900 hover:bg-navy-800 text-white font-semibold text-base shadow-lg shadow-navy-900/20 hover:shadow-navy-900/30 transition-all duration-300 relative overflow-hidden group"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[100%] group-hover:animate-[shimmer_1.5s_infinite]" />
              {loading ? (
                <span className="flex items-center gap-3">
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Memproses Login...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Masuk Sekarang
                  <LogIn className="w-4 h-4 ml-1" />
                </span>
              )}
            </Button>
          </form>

        </div>

        <p className="text-center text-xs text-white/40 mt-8 font-data font-medium">
          SIMONTA v1.0 — Sistem Monitoring Tugas Akhir © 2026
        </p>
      </motion.div>
    </div>
  );
}
