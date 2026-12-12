"use client";

import Link from "next/link";
import { useDataStore } from "@/app/components/DataStore";

export default function PenggunaDetailPage({ params }) {
  const { pengguna } = useDataStore();
  const { id } = params;
  const pgId = id; // UUID
  const data = pengguna.find((p) => p.id === pgId);

  if (!data) {
    return (
      <div className="container-fluid py-5">
        <div className="text-center">
          <h1 className="text-navy">Data Tidak Ditemukan</h1>
          <p className="text-muted">Pengguna yang Anda cari tidak tersedia.</p>
          <Link href="/pengguna" className="btn btn-simdam-navy mt-3">
            <i className="bi bi-arrow-left me-2"></i>Kembali ke Data Pengguna
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-0 text-gray-800">Detail Pengguna</h1>
          <p className="text-muted mb-0">Informasi lengkap pengguna</p>
        </div>
        <div className="d-flex gap-2">
          <Link href="/pengguna" className="btn btn-outline-secondary">
            <i className="bi bi-arrow-left me-2"></i>Kembali
          </Link>
          <Link href={`/pengguna/${pgId}/edit`} className="btn btn-outline-primary">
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
                      Nama Lengkap
                    </th>
                    <td>{data.nama_lengkap}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-muted fw-bold">
                      Email
                    </th>
                    <td>{data.email}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-muted fw-bold">
                      Role
                    </th>
                    <td>
                      <span className="badge bg-info text-dark">{data.role}</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-muted fw-bold">
                      Status
                    </th>
                    <td>
                      <span className={`badge ${data.status === "Aktif" ? "bg-success" : "bg-secondary"}`}>
                        {data.status}
                      </span>
                    </td>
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
