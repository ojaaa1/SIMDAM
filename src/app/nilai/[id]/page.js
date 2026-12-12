"use client";

import Link from "next/link";
import { useDataStore } from "@/app/components/DataStore";

export default function NilaiDetailPage({ params }) {
  const { nilai } = useDataStore();
  const { id } = params;
  const nilId = Number(id);
  const data = nilai.find((n) => n.id === nilId);

  if (!data) {
    return (
      <div className="container-fluid py-5">
        <div className="text-center">
          <h1 className="text-navy">Data Tidak Ditemukan</h1>
          <p className="text-muted">Data nilai yang Anda cari tidak tersedia.</p>
          <Link href="/nilai" className="btn btn-simdam-navy mt-3">
            <i className="bi bi-arrow-left me-2"></i>Kembali ke Data Nilai
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-0 text-gray-800">Detail Nilai</h1>
          <p className="text-muted mb-0">Informasi lengkap nilai mahasiswa</p>
        </div>
        <div className="d-flex gap-2">
          <Link href="/nilai" className="btn btn-outline-secondary">
            <i className="bi bi-arrow-left me-2"></i>Kembali
          </Link>
          <Link href={`/nilai/${nilId}/edit`} className="btn btn-outline-primary">
            <i className="bi bi-pencil me-2"></i>Ubah
          </Link>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6">
          <div className="card card-simdam border-0 shadow-sm">
            <div className="card-body">
              <table className="table table-borderless">
                <tbody>
                  <tr>
                    <th scope="row" className="text-muted fw-bold" style={{ width: "40%" }}>
                      NIM
                    </th>
                    <td>{data.nim}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-muted fw-bold">
                      Nama Mahasiswa
                    </th>
                    <td>{data.mahasiswa?.nama_lengkap || "-"}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-muted fw-bold">
                      Mata Kuliah
                    </th>
                    <td>
                      {data.mata_kuliah
                        ? `${data.mata_kuliah.kode_mk} - ${data.mata_kuliah.nama_mata_kuliah}`
                        : data.kode_mk}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-muted fw-bold">
                      Nilai Angka
                    </th>
                    <td>{data.nilai}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-muted fw-bold">
                      Grade
                    </th>
                    <td>
                      <span className={`badge ${Number(data.nilai) >= 75 ? "bg-success" : "bg-warning text-dark"}`}>
                        {data.grade}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-muted fw-bold">
                      Semester
                    </th>
                    <td>{data.semester || "-"}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-muted fw-bold">
                      Tahun Ajaran
                    </th>
                    <td>{data.tahun_ajaran || "-"}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
