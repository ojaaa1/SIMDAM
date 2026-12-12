"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

function RegisterForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    nama_lengkap: "",
    email: "",
    password: "",
    role: "mahasiswa",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
        options: {
          data: {
            nama_lengkap: form.nama_lengkap,
            role: form.role,
          },
        },
      });
      if (authError) {
        setError(authError.message);
        return;
      }
      setError(null);
      router.push("/login?message=Registrasi+berhasil.+Silakan+login.");
    } catch (err) {
      setError("Terjadi kesalahan saat mendaftar. Coba lagi.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const roleOptions = [
    { value: "mahasiswa", label: "Mahasiswa" },
    { value: "dosen", label: "Dosen" },
    { value: "operator", label: "Operator" },
  ];

  return (
    <div className="d-flex align-items-center center min-vh-100 bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card card-simdam border-0 shadow-sm">
              <div className="card-body p-4 p-md-5">
                <div className="text-center mb-4">
                  <i className="bi bi-person-plus-fill text-primary fs-1 mb-3"></i>
                  <h2 className="fw-bold">Daftar SIMDAM</h2>
                  <p className="text-muted">Buat akun baru untuk Sistem Informasi Manajemen Data Mahasiswa</p>
                </div>
                {error && (
                  <div className="alert alert-danger py-2 small" role="alert">
                    <i className="bi bi-exclamation-triangle me-1"></i>{error}
                  </div>
                )}
                <form onSubmit={handleSubmit} className="needs-validation">
                  <div className="mb-3">
                    <label htmlFor="nama_lengkap" className="form-label">Nama Lengkap</label>
                    <input id="nama_lengkap" name="nama_lengkap" type="text" className="form-control" placeholder="Masukkan nama lengkap" value={form.nama_lengkap} onChange={handleChange} required />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input id="email" name="email" type="email" className="form-control" placeholder="nama@simdam.ac.id" value={form.email} onChange={handleChange} required />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input id="password" name="password" type="password" className="form-control" placeholder="Minimal 6 karakter" value={form.password} onChange={handleChange} required minLength="6" />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="role" className="form-label">Role</label>
                    <select id="role" name="role" className="form-select" value={form.role} onChange={handleChange}>
                      {roleOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </div>
                  <div className="d-grid">
                    <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Mendaftar...
                        </>
                      ) : (
                        "Daftar"
                      )}
                    </button>
                  </div>
                </form>
                <div className="text-center mt-4">
                  <p className="text-muted small mb-2">Sudah punya akun?</p>
                  <Link href="/login" className="text-decoration-none fw-bold">
                    <i className="bi bi-box-arrow-in-right me-1"></i>Masuk
                  </Link>
                </div>
                <div className="text-center mt-3">
                  <Link href="/" className="text-decoration-none"><i className="bi bi-house me-1"></i>Beranda</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DaftarPage() {
  return (
    <Suspense fallback={<div className="d-flex justify-content-center align-items-center min-vh-100"><span className="spinner-border text-primary"></span></div>}>
      <RegisterForm />
    </Suspense>
  );
}