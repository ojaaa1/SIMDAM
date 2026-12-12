"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useDataStore } from "@/app/components/DataStore";
import FormSelect from "@/app/components/FormInput";

export default function MataKuliahEditPage({ params }) {
  const router = useRouter();
  const { mataKuliah, jurusan, updateMataKuliah } = useDataStore();
  const { id } = params;
  const mkId = Number(id);

  const data = mataKuliah.find((mk) => mk.id === mkId);
  const [form, setForm] = useState({
    kode_mk: "",
    nama_mata_kuliah: "",
    sks: "",
    semester: "",
    jurusan_id: "",
  });
  const [initializedId, setInitializedId] = useState(null);
  const [saving, setSaving] = useState(false);

  // Inisialisasi form saat data tersedia (bukan dalam effect)
  if (data && initializedId !== data.id) {
    setInitializedId(data.id);
    setForm({
      kode_mk: data.kode_mk || "",
      nama_mata_kuliah: data.nama_mata_kuliah || "",
      sks: data.sks ? String(data.sks) : "",
      semester: data.semester ? String(data.semester) : "",
      jurusan_id: data.jurusan_id || "",
    });
  }

  const loading = !data;

  if (!loading && mataKuliah.length > 0 && !data && typeof window !== "undefined") {
    router.push("/mata-kuliah");
    return null;
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateMataKuliah(mkId, {
        kode_mk: form.kode_mk.trim(),
        nama_mata_kuliah: form.nama_mata_kuliah.trim(),
        sks: parseInt(form.sks),
        semester: parseInt(form.semester),
        jurusan_id: Number(form.jurusan_id),
      });
      router.push(`/mata-kuliah/${mkId}`);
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
          <h1 className="h3 mb-0 text-gray-800">Ubah Mata Kuliah</h1>
          <p className="text-muted mb-0">Edit data mata kuliah</p>
        </div>
        <div className="d-flex gap-2">
          <Link href={`/mata-kuliah/${mkId}`} className="btn btn-outline-secondary">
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
                  <label htmlFor="kode_mk" className="form-label">
                    Kode Mata Kuliah <span className="text-danger">*</span>
                  </label>
                  <input
                    id="kode_mk"
                    name="kode_mk"
                    type="text"
                    className="form-control"
                    value={form.kode_mk}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="nama_mata_kuliah" className="form-label">
                    Nama Mata Kuliah <span className="text-danger">*</span>
                  </label>
                  <input
                    id="nama_mata_kuliah"
                    name="nama_mata_kuliah"
                    type="text"
                    className="form-control"
                    value={form.nama_mata_kuliah}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="sks" className="form-label">
                    SKS <span className="text-danger">*</span>
                  </label>
                  <input
                    id="sks"
                    name="sks"
                    type="number"
                    className="form-control"
                    min="1"
                    max="6"
                    value={form.sks}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="semester" className="form-label">
                    Semester <span className="text-danger">*</span>
                  </label>
                  <input
                    id="semester"
                    name="semester"
                    type="number"
                    className="form-control"
                    min="1"
                    max="8"
                    value={form.semester}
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
