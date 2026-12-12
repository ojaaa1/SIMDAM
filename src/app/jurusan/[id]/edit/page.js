"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useDataStore } from "@/app/components/DataStore";

export default function JurusanEditPage({ params }) {
  const router = useRouter();
  const { jurusan, updateJurusan } = useDataStore();
  const { id } = params;
  const jurId = Number(id);

  const data = jurusan.find((j) => j.id === jurId);
  const [form, setForm] = useState({
    kode_jurusan: "",
    nama_jurusan: "",
    fakultas: "",
  });
  const [initializedId, setInitializedId] = useState(null);
  const [saving, setSaving] = useState(false);

  // Inisialisasi form saat data tersedia (bukan dalam effect)
  if (data && initializedId !== data.id) {
    setInitializedId(data.id);
    setForm({
      kode_jurusan: data.kode_jurusan || "",
      nama_jurusan: data.nama_jurusan || "",
      fakultas: data.fakultas || "",
    });
  }

  const loading = !data;

  if (!loading && jurusan.length > 0 && !data && typeof window !== "undefined") {
    router.push("/jurusan");
    return null;
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateJurusan(jurId, {
        kode_jurusan: form.kode_jurusan.trim(),
        nama_jurusan: form.nama_jurusan.trim(),
        fakultas: form.fakultas.trim(),
      });
      router.push(`/jurusan/${jurId}`);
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
          <h1 className="h3 mb-0 text-gray-800">Ubah Jurusan</h1>
          <p className="text-muted mb-0">Edit data jurusan</p>
        </div>
        <div className="d-flex gap-2">
          <Link href={`/jurusan/${jurId}`} className="btn btn-outline-secondary">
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
                  <label htmlFor="kode_jurusan" className="form-label">
                    Kode Jurusan <span className="text-danger">*</span>
                  </label>
                  <input
                    id="kode_jurusan"
                    name="kode_jurusan"
                    type="text"
                    className="form-control"
                    placeholder="Contoh: TI"
                    value={form.kode_jurusan}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="nama_jurusan" className="form-label">
                    Nama Jurusan <span className="text-danger">*</span>
                  </label>
                  <input
                    id="nama_jurusan"
                    name="nama_jurusan"
                    type="text"
                    className="form-control"
                    placeholder="Contoh: Teknik Informatika"
                    value={form.nama_jurusan}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="fakultas" className="form-label">
                    Fakultas <span className="text-danger">*</span>
                  </label>
                  <input
                    id="fakultas"
                    name="fakultas"
                    type="text"
                    className="form-control"
                    placeholder="Contoh: Teknik"
                    value={form.fakultas}
                    onChange={handleChange}
                    required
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
