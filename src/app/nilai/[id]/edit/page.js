"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useDataStore } from "@/app/components/DataStore";
import { hitungGrade } from "@/app/lib/grade";

const tahunAjaranOptions = [
  { value: "2024/2025", label: "2024/2025" },
  { value: "2025/2026", label: "2025/2026" },
];

export default function NilaiEditPage({ params }) {
  const router = useRouter();
  const { nilai, mahasiswa, mataKuliah, updateNilai } = useDataStore();
  const { id } = params;
  const nilId = Number(id);

  const data = nilai.find((n) => n.id === nilId);
  const [form, setForm] = useState({
    nim: "",
    kode_mk: "",
    nilai: "",
    semester: "",
    tahun_ajaran: "",
  });
  const [initializedId, setInitializedId] = useState(null);
  const [saving, setSaving] = useState(false);

  // Inisialisasi form saat data tersedia (bukan dalam effect)
  if (data && initializedId !== data.id) {
    setInitializedId(data.id);
    setForm({
      nim: data.nim || "",
      kode_mk: data.kode_mk || "",
      nilai: data.nilai != null ? String(data.nilai) : "",
      semester: data.semester || "",
      tahun_ajaran: data.tahun_ajaran || "",
    });
  }

  const loading = !data;

  if (!loading && nilai.length > 0 && !data && typeof window !== "undefined") {
    router.push("/nilai");
    return null;
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateNilai(nilId, {
        nim: form.nim,
        kode_mk: form.kode_mk,
        nilai: Number(form.nilai),
        grade: hitungGrade(form.nilai),
        semester: form.semester,
        tahun_ajaran: form.tahun_ajaran,
      });
      router.push(`/nilai/${nilId}`);
    } catch {
      // error ditampilkan via toast
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="container-fluid text-center py-5">
        <span className="spinner-border text-primary"></span>
        <p className="text-muted mt-3">Memuat data...</p>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-0 text-gray-800">Ubah Nilai</h1>
          <p className="text-muted mb-0">Edit data nilai mahasiswa</p>
        </div>
        <div className="d-flex gap-2">
          <Link href={`/nilai/${nilId}`} className="btn btn-outline-secondary">
            <i className="bi bi-arrow-left me-2"></i>Kembali
          </Link>
          <button type="submit" form="editForm" className="btn btn-simdam-navy" disabled={saving}>
            Simpan Perubahan
          </button>
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="card card-simdam border-0 shadow-sm">
            <div className="card-body p-4">
              <form id="editForm" onSubmit={handleSubmit} className="needs-validation">
                <div className="mb-3">
                  <label htmlFor="nim" className="form-label">
                    Mahasiswa <span className="text-danger">*</span>
                  </label>
                  <select
                    id="nim"
                    name="nim"
                    className="form-select"
                    value={form.nim}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>
                      Pilih mahasiswa...
                    </option>
                    {mahasiswa.map((m) => (
                      <option key={m.nim} value={m.nim}>
                        {m.nim} - {m.nama_lengkap}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-3">
                  <label htmlFor="kode_mk" className="form-label">
                    Mata Kuliah <span className="text-danger">*</span>
                  </label>
                  <select
                    id="kode_mk"
                    name="kode_mk"
                    className="form-select"
                    value={form.kode_mk}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>
                      Pilih mata kuliah...
                    </option>
                    {mataKuliah.map((mk) => (
                      <option key={mk.kode_mk} value={mk.kode_mk}>
                        {mk.kode_mk} - {mk.nama_mata_kuliah}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-3">
                  <label htmlFor="nilai" className="form-label">
                    Nilai Angka <span className="text-danger">*</span>
                  </label>
                  <input
                    id="nilai"
                    name="nilai"
                    type="number"
                    className="form-control"
                    min="0"
                    max="100"
                    step="0.01"
                    value={form.nilai}
                    onChange={handleChange}
                    required
                  />
                  <div className="form-text mt-1">
                    Grade: <strong>{form.nilai !== "" ? hitungGrade(form.nilai) : "-"}</strong>
                  </div>
                </div>
                <div className="mb-3">
                  <label htmlFor="semester" className="form-label">
                    Semester <span className="text-danger">*</span>
                  </label>
                  <select
                    id="semester"
                    name="semester"
                    className="form-select"
                    value={form.semester}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>
                      Pilih semester...
                    </option>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                      <option key={s} value={String(s)}>
                        Semester {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-3">
                  <label htmlFor="tahun_ajaran" className="form-label">
                    Tahun Ajaran <span className="text-danger">*</span>
                  </label>
                  <select
                    id="tahun_ajaran"
                    name="tahun_ajaran"
                    className="form-select"
                    value={form.tahun_ajaran}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>
                      Pilih tahun ajaran...
                    </option>
                    {tahunAjaranOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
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
                        <i className="bi bi-save me-2"></i>Simpan Perubahan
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
