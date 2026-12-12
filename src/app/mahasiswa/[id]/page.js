"use client";

import Link from "next/link";
import { useDataStore } from "@/app/components/DataStore";

export default function MahasiswaDetailPage({ params }) {
  const { mahasiswa, nilai } = useDataStore();
  const { id } = params;
  const mhsId = Number(id);
  const data = mahasiswa.find((m) => m.id === mhsId);

  const nilaiMahasiswa = nilai.filter((n) => n.nim === data?.nim);

  if (!data) {
    return (
      <div className="container-fluid py-5">
        <div className="text-center">
          <h1 className="text-navy">Data Tidak Ditemukan</h1>
          <p className="text-muted">Mahasiswa yang Anda cari tidak tersedia.</p>
          <Link href="/mahasiswa" className="btn btn-simdam-navy mt-3">
            <i className="bi bi-arrow-left me-2"></i>Kembali ke Data Mahasiswa
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-0 text-gray-800">Detail Mahasiswa</h1>
          <p className="text-muted mb-0">Informasi lengkap mahasiswa</p>
        </div>
        <div className="d-flex gap-2">
          <Link href="/mahasiswa" className="btn btn-outline-secondary">
            <i className="bi bi-arrow-left me-2"></i>Kembali
          </Link>
          <Link href={`/mahasiswa/${mhsId}/edit`} className="btn btn-outline-primary">
            <i className="bi bi-pencil me-2"></i>Ubah
          </Link>
        </div>
      </div>

      <div className="row">
        <div className="col-md-4">
          <div className="card card-simdam border-0 shadow-sm mb-4">
            <div className="card-body text-center">
              <div className="bg-light rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center" style={{ width: 120, height: 120 }}>
                <i className="bi bi-person-fill text-primary" style={{ fontSize: "3rem" }}></i>
              </div>
              <h5 className="card-title">{data.nama_lengkap}</h5>
              <p className="text-muted small">{data.nim}</p>
              <span className={`badge ${data.status === "Aktif" ? "bg-success" : "bg-warning text-dark"}`}>
                {data.status || "-"}
              </span>
            </div>
          </div>
        </div>

        <div className="col-md-8">
          <div className="card card-simdam border-0 shadow-sm mb-4">
            <div className="card-body">
              <table className="table table-borderless">
                <tbody>
                  <tr>
                    <th scope="row" className="text-muted fw-bold" style={{ width: "30%" }}>NIM</th>
                    <td>{data.nim}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-muted fw-bold">Nama Lengkap</th>
                    <td>{data.nama_lengkap}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-muted fw-bold">Jurusan</th>
                    <td>{data.jurusan ? `${data.jurusan.kode_jurusan} - ${data.jurusan.nama_jurusan}` : "-"}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-muted fw-bold">Kelas</th>
                    <td>{data.kelas ? `${data.kelas.kode_kelas} - ${data.kelas.nama_kelas}` : "-"}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-muted fw-bold">Email</th>
                    <td>{data.email}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-muted fw-bold">Status</th>
                    <td>{data.status}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="card card-simdam border-0 shadow-sm">
            <div className="card-header bg-white">
              <h5 className="card-title mb-0">
                <i className="bi bi-journal-check text-navy me-2"></i>Riwayat Nilai ({nilaiMahasiswa.length})
              </h5>
            </div>
            <div className="card-body p-0">
              {nilaiMahasiswa.length === 0 ? (
                <p className="text-muted text-center py-4 mb-0">Belum ada data nilai.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover mb-0 align-middle">
                    <thead>
                      <tr>
                        <th>Mata Kuliah</th>
                        <th>Semester</th>
                        <th>Nilai</th>
                        <th>Grade</th>
                      </tr>
                    </thead>
                    <tbody>
                      {nilaiMahasiswa.map((n) => (
                        <tr key={n.id}>
                          <td>{n.mata_kuliah?.nama_mata_kuliah || n.kode_mk}</td>
                          <td>{n.semester || "-"}</td>
                          <td>{n.nilai}</td>
                          <td><span className="badge bg-primary">{n.grade}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
