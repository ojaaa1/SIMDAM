"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useDataStore } from "@/app/components/DataStore";
import FormSelect from "@/app/components/FormInput";

const roleOptions = [
  { value: "admin", label: "Administrator" },
  { value: "operator", label: "Operator" },
  { value: "dosen", label: "Dosen" },
  { value: "mahasiswa", label: "Mahasiswa" },
];

const statusOptions = [
  { value: "Aktif", label: "Aktif" },
  { value: "Nonaktif", label: "Non Aktif" },
];

export default function PenggunaCreatePage() {
  const router = useRouter();
  const { showNotification } = useDataStore();
  const [form, setForm] = useState({
    nama_lengkap: "",
    email: "",
    role: "",
    status: "Aktif",
    password: "",
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      // Akun dibuat melalui Server Action (admin API) agar password
      // tidak pernah melewati/tersimpan di sisi browser.
      const res = await fetch("/api/pengguna", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nama_lengkap: form.nama_lengkap.trim(),
          email: form.email.trim(),
          role: form.role,
          status: form.status,
          password: form.password,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        showNotification("danger", json.error || "Gagal membuat pengguna.", "Gagal");
        return;
      }
      showNotification("success", "Pengguna berhasil dibuat.");
      router.push("/pengguna");
    } catch (err) {
      console.error(err);
      showNotification("danger", "Terjadi kesalahan jaringan.", "Gagal");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-0 text-gray-800">Tambah Pengguna</h1>
          <p className="text-muted mb-0">Tambah akun pengguna baru (Supabase Auth)</p>
        </div>
        <Link href="/pengguna" className="btn btn-outline-secondary">
          <i className="bi bi-arrow-left me-2"></i>Kembali
        </Link>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="card card-simdam border-0 shadow-sm">
            <div className="card-body p-4">
              <form onSubmit={handleSubmit} className="needs-validation">
                <div className="mb-3">
                  <label htmlFor="nama_lengkap" className="form-label">
                    Nama Lengkap <span className="text-danger">*</span>
                  </label>
                  <input
                    id="nama_lengkap"
                    name="nama_lengkap"
                    type="text"
                    className="form-control"
                    placeholder="Masukkan nama lengkap"
                    value={form.nama_lengkap}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Email <span className="text-danger">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="form-control"
                    placeholder="nama@simdam.ac.id"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="password" className="form-label">
                    Password Awal <span className="text-danger">*</span>
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    className="form-control"
                    minLength={8}
                    placeholder="Minimal 8 karakter"
                    value={form.password}
                    onChange={handleChange}
                    required
                  />
                  <div className="form-text">
                    Password disimpan aman di Supabase Auth, bukan di tabel pengguna.
                  </div>
                </div>
                <FormSelect
                  label="Role"
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  options={roleOptions}
                  required
                />
                <FormSelect
                  label="Status"
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  options={statusOptions}
                  required
                />
                <div className="d-grid mt-4">
                  <button type="submit" className="btn btn-simdam-navy btn-lg" disabled={saving}>
                    {saving ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Menyimpan...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-save me-2"></i>Simpan Data
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
