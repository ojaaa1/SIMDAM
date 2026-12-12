"use client";

import Link from "next/link";
import { useDataStore } from "@/app/components/DataStore";

export default function KelasDetailPage({ params }) {
  const { kelas, mahasiswa } = useDataStore();
  const { id } = params;
  const klsId = Number(id);
  const data = kelas.find((k) => k.id === klsId);

  if (!data) {
    return (
      <div className="container-fluid py-5">
        <div className="text-center">
          <h1 className="text-navy">Data Tidak Ditemukan</h1>
          <p className="text-muted">Kelas yang Anda cari tidak tersedia.</p>
          <Link href="/kelas" className="btn btn-simdam-navy mt-3">
            <i className="bi bi-arrow-left me-2"></i>Kembali ke Data Kelas
          </Link>
        </div>
      </div>
    );
  }

  const anggota = mahasiswa.filter((m) => m.kelas_id === klsId);

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-0 text-gray-800">Detail Kelas</h1>
          <p className="text-muted mb-0">Informasi lengkap kelas</p>
        </div>
        <div className="d-flex gap-2">
          <Link href="/kelas" className="btn btn-outline-secondary">
            <i className="bi bi-arrow-left me-2"></i>Kembali
          </Link>
          <Link href={`/kelas/${klsId}/edit`} className="btn btn-outline-primary">
            <i className="bi bi-pencil me-2"></i>Ubah
          </Link>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6">
          <div className="card card-simdam border-0 shadow-sm mb-4">
            <div className="card-body">
              <table className="table table-borderless">
                <tbody>
                  <tr>
                    <th scope="row" className="text-muted fw-bold" style={{ width: "40%" }}>
                      Kode Kelas
                    </th>
                    <td>{data.kode_kelas}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-muted fw-bold">
                      Nama Kelas
                    </th>
                    <td>{data.nama_kelas}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-muted fw-bold">
                      Tahun Ajaran
                    </th>
                    <td>{data.tahun_ajaran}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-muted fw-bold">
                      Semester
                    </th>
                    <td>{data.semester}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-muted fw-bold">
                      Kapasitas
                    </th>
                    <td>
                      {data.kapasitas ? `${anggota.length} / ${data.kapasitas} terisi` : "-"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card card-simdam border-0 shadow-sm">
            <div className="card-header bg-white">
              <h5 className="card-title mb-0">
                <i className="bi bi-people text-navy me-2"></i>Mahasiswa di Kelas Ini ({anggota.length})
              </h5>
            </div>
            <div className="card-body p-0">
              {anggota.length === 0 ? (
                <p className="text-muted text-center py-4 mb-0">Belum ada mahasiswa di kelas ini.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover mb-0 align-middle">
                    <thead>
                      <tr>
                        <th>NIM</th>
                        <th>Nama</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {anggota.map((m) => (
                        <tr key={m.id}>
                          <td>{m.nim}</td>
                          <td>{m.nama_lengkap}</td>
                          <td>
                            <span className={`badge ${m.status === "Aktif" ? "bg-success" : "bg-warning text-dark"}`}>
                              {m.status}
                            </span>
                          </td>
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
