"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useDataStore } from "@/app/components/DataStore";
import FormSelect from "@/app/components/FormInput";

const semesterOptions = [
  { value: "Ganjil", label: "Ganjil" },
  { value: "Genap", label: "Genap" },
];

export default function KelasCreatePage() {
  const router = useRouter();
  const { addKelas } = useDataStore();
  const [form, setForm] = useState({
    kode_kelas: "",
    nama_kelas: "",
    tahun_ajaran: "",
    semester: "",
    kapasitas: "",
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await addKelas({
        kode_kelas: form.kode_kelas.trim(),
        nama_kelas: form.nama_kelas.trim(),
        tahun_ajaran: form.tahun_ajaran.trim(),
        semester: form.semester,
        kapasitas: form.kapasitas ? parseInt(form.kapasitas) : null,
      });
      router.push("/kelas");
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
          <h1 className="h3 mb-0 text-gray-800">Tambah Kelas</h1>
          <p className="text-muted mb-0">Tambah data kelas baru</p>
        </div>
        <Link href="/kelas" className="btn btn-outline-secondary">
          <i className="bi bi-arrow-left me-2"></i>Kembali
        </Link>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="card card-simdam border-0 shadow-sm">
            <div className="card-body p-4">
              <form onSubmit={handleSubmit} className="needs-validation">
                <div className="mb-3">
                  <label htmlFor="kode_kelas" className="form-label">
                    Kode Kelas <span className="text-danger">*</span>
                  </label>
                  <input
                    id="kode_kelas"
                    name="kode_kelas"
                    type="text"
                    className="form-control"
                    placeholder="Contoh: TI-2A"
                    value={form.kode_kelas}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="nama_kelas" className="form-label">
                    Nama Kelas <span className="text-danger">*</span>
                  </label>
                  <input
                    id="nama_kelas"
                    name="nama_kelas"
                    type="text"
                    className="form-control"
                    placeholder="Contoh: Kelas TI-2A"
                    value={form.nama_kelas}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="tahun_ajaran" className="form-label">
                    Tahun Ajaran <span className="text-danger">*</span>
                  </label>
                  <input
                    id="tahun_ajaran"
                    name="tahun_ajaran"
                    type="text"
                    className="form-control"
                    placeholder="Contoh: 2025/2026"
                    value={form.tahun_ajaran}
                    onChange={handleChange}
                    required
                  />
                </div>
                <FormSelect
                  label="Semester"
                  name="semester"
                  value={form.semester}
                  onChange={handleChange}
                  options={semesterOptions}
                  required
                />
                <div className="mb-3">
                  <label htmlFor="kapasitas" className="form-label">
                    Kapasitas
                  </label>
                  <input
                    id="kapasitas"
                    name="kapasitas"
                    type="number"
                    className="form-control"
                    min="1"
                    placeholder="Contoh: 40"
                    value={form.kapasitas}
                    onChange={handleChange}
                  />
                </div>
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
