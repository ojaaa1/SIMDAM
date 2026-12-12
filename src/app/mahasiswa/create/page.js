"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useDataStore } from "@/app/components/DataStore";
import FormSelect from "@/app/components/FormInput";

export default function MahasiswaCreatePage() {
  const router = useRouter();
  const { addMahasiswa, jurusan, kelas, isLoaded } = useDataStore();
  const [form, setForm] = useState({
    nim: "",
    nama_lengkap: "",
    email: "",
    jurusan_id: "",
    kelas_id: "",
    status: "Aktif",
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await addMahasiswa({
        nim: form.nim.trim(),
        nama_lengkap: form.nama_lengkap.trim(),
        email: form.email.trim(),
        jurusan_id: Number(form.jurusan_id),
        kelas_id: form.kelas_id ? Number(form.kelas_id) : null,
        status: form.status,
      });
      router.push("/mahasiswa");
    } catch {
      // error ditampilkan via toast
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-0 text-gray-800">Tambah Mahasiswa</h1>
          <p className="text-muted mb-0">Isi formulir data mahasiswa baru</p>
        </div>
        <Link href="/mahasiswa" className="btn btn-outline-secondary">
          <i className="bi bi-arrow-left me-2"></i>Kembali
        </Link>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="card card-simdam border-0 shadow-sm">
            <div className="card-body p-4">
              <form onSubmit={handleSubmit} className="needs-validation">
                <div className="mb-3">
                  <label htmlFor="nim" className="form-label">
                    NIM <span className="text-danger">*</span>
                  </label>
                  <input
                    id="nim"
                    name="nim"
                    type="text"
                    className="form-control"
                    placeholder="Contoh: 22010101"
                    value={form.nim}
                    onChange={handleChange}
                    required
                  />
                </div>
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
                    placeholder="mahasiswa@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <FormSelect
                  label="Jurusan"
                  name="jurusan_id"
                  value={form.jurusan_id}
                  onChange={handleChange}
                  options={jurusan.map((j) => ({
                    value: j.id,
                    label: `${j.kode_jurusan} - ${j.nama_jurusan}`,
                  }))}
                  required
                />
                <FormSelect
                  label="Kelas"
                  name="kelas_id"
                  value={form.kelas_id}
                  onChange={handleChange}
                  options={kelas.map((k) => ({
                    value: k.id,
                    label: `${k.kode_kelas} - ${k.nama_kelas}`,
                  }))}
                />
                <FormSelect
                  label="Status"
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  options={[
                    { value: "Aktif", label: "Aktif" },
                    { value: "Cuti", label: "Cuti" },
                    { value: "Lulus", label: "Lulus" },
                    { value: "Nonaktif", label: "Nonaktif" },
                  ]}
                  required
                />
                {!isLoaded && (
                  <div className="alert alert-info py-2 small">
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Memuat data jurusan & kelas...
                  </div>
                )}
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
