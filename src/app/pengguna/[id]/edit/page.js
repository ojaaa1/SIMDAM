"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useDataStore } from "@/app/components/DataStore";
import FormSelect from "@/app/components/FormInput";
import { getUserClient } from "@/lib/supabase/auth";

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

export default function PenggunaEditPage({ params }) {
  const router = useRouter();
  const { pengguna, updatePengguna } = useDataStore();
  const { id } = params;
  const pgId = id; // UUID, jangan di-parse ke integer

  const data = pengguna.find((p) => p.id === pgId);
  const [form, setForm] = useState({
    nama_lengkap: "",
    email: "",
    role: "",
    status: "",
  });
  const [initializedId, setInitializedId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [isSelf, setIsSelf] = useState(false);

  useEffect(() => {
    async function checkSelf() {
      const user = await getUserClient();
      if (user?.id === pgId) setIsSelf(true);
    }
    checkSelf();
  }, [pgId]);

  // Inisialisasi form saat data tersedia (bukan dalam effect)
  if (data && initializedId !== data.id) {
    setInitializedId(data.id);
    setForm({
      nama_lengkap: data.nama_lengkap || "",
      email: data.email || "",
      role: data.role || "",
      status: data.status || "",
    });
  }

  const loading = !data;

  if (!loading && pengguna.length > 0 && !data && typeof window !== "undefined") {
    router.push("/pengguna");
    return null;
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      // Pengguna tidak boleh mengubah role miliknya sendiri
      const data = pengguna.find((p) => p.id === pgId);
      const payload = {
        nama_lengkap: form.nama_lengkap.trim(),
        email: form.email.trim(),
        status: form.status,
      };
      if (!isSelf) {
        payload.role = form.role;
      }
      await updatePengguna(pgId, payload);
      router.push(`/pengguna/${pgId}`);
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
          <h1 className="h3 mb-0 text-gray-800">Ubah Pengguna</h1>
          <p className="text-muted mb-0">Edit data pengguna</p>
        </div>
        <div className="d-flex gap-2">
          <Link href={`/pengguna/${pgId}`} className="btn btn-outline-secondary">
            <i className="bi bi-arrow-left me-2"></i>Kembali
          </Link>
          <button type="submit" form="editForm" className="btn btn-simdam-navy" disabled={saving}>
            Simpan Perubahan
          </button>
        </div>
      </div>

      {isSelf && (
        <div className="alert alert-warning py-2 small">
          <i className="bi bi-shield-exclamation me-1"></i>
          Anda tidak dapat mengubah role akun Anda sendiri demi keamanan sistem.
        </div>
      )}

      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="card card-simdam border-0 shadow-sm">
            <div className="card-body p-4">
              <form id="editForm" onSubmit={handleSubmit} className="needs-validation">
                <div className="mb-3">
                  <label htmlFor="nama_lengkap" className="form-label">
                    Nama Lengkap <span className="text-danger">*</span>
                  </label>
                  <input
                    id="nama_lengkap"
                    name="nama_lengkap"
                    type="text"
                    className="form-control"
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
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <FormSelect
                  label="Role"
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  options={roleOptions}
                  required
                  disabled={isSelf}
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
