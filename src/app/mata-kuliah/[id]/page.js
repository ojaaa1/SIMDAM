"use client";

import Link from "next/link";
import { useDataStore } from "@/app/components/DataStore";

export default function MataKuliahDetailPage({ params }) {
  const { mataKuliah, nilai } = useDataStore();
  const { id } = params;
  const mkId = Number(id);
  const data = mataKuliah.find((mk) => mk.id === mkId);

  if (!data) {
    return (
      <div className="container-fluid py-5">
        <div className="text-center">
          <h1 className="text-navy">Data Tidak Ditemukan</h1>
          <p className="text-muted">Mata kuliah yang Anda cari tidak tersedia.</p>
          <Link href="/mata-kuliah" className="btn btn-simdam-navy mt-3">
            <i className="bi bi-arrow-left me-2"></i>Kembali ke Data Mata Kuliah
          </Link>
        </div>
      </div>
    );
  }

  const daftarNilai = nilai.filter((n) => n.kode_mk === data.kode_mk);
  const rataRata =
    daftarNilai.length > 0
      ? (
        daftarNilai.reduce((sum, n) => sum + Number(n.nilai || 0), 0) /
        daftarNilai.length
      ).toFixed(2)
      : null;

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-0 text-gray-800">Detail Mata Kuliah</h1>
          <p className="text-muted mb-0">Informasi lengkap mata kuliah</p>
        </div>
        <div className="d-flex gap-2">
          <Link href="/mata-kuliah" className="btn btn-outline-secondary">
            <i className="bi bi-arrow-left me-2"></i>Kembali
          </Link>
          <Link href={`/mata-kuliah/${mkId}/edit`} className="btn btn-outline-primary">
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
                      Kode Mata Kuliah
                    </th>
                    <td>{data.kode_mk}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-muted fw-bold">
                      Nama Mata Kuliah
                    </th>
                    <td>{data.nama_mata_kuliah}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-muted fw-bold">
                      SKS
                    </th>
                    <td>{data.sks}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-muted fw-bold">
                      Semester
                    </th>
                    <td>{data.semester}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-muted fw-bold">
                      Jurusan
                    </th>
                    <td>{data.jurusan ? `${data.jurusan.kode_jurusan} - ${data.jurusan.nama_jurusan}` : "-"}</td>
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
                <i className="bi bi-journal-check text-navy me-2"></i>Nilai Mata Kuliah Ini ({daftarNilai.length})
              </h5>
            </div>
            <div className="card-body p-0">
              {daftarNilai.length === 0 ? (
                <p className="text-muted text-center py-4 mb-0">Belum ada data nilai.</p>
              ) : (
                <>
                  <div className="px-3 py-2 border-bottom">
                    <span className="text-muted small">Rata-rata nilai: </span>
                    <strong className="text-navy">{rataRata}</strong>
                  </div>
                  <div className="table-responsive">
                    <table className="table table-hover mb-0 align-middle">
                      <thead>
                        <tr>
                          <th>NIM</th>
                          <th>Nama</th>
                          <th>Nilai</th>
                          <th>Grade</th>
                        </tr>
                      </thead>
                      <tbody>
                        {daftarNilai.map((n) => (
                          <tr key={n.id}>
                            <td>{n.nim}</td>
                            <td>{n.mahasiswa?.nama_lengkap || "-"}</td>
                            <td>{n.nilai}</td>
                            <td><span className="badge bg-primary">{n.grade}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
