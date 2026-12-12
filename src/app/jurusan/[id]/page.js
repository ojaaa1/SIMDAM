"use client";

import Link from "next/link";
import { useDataStore } from "@/app/components/DataStore";

export default function JurusanDetailPage({ params }) {
  const { jurusan, mahasiswa, mataKuliah } = useDataStore();
  const { id } = params;
  const jurId = Number(id);
  const data = jurusan.find((j) => j.id === jurId);

  if (!data) {
    return (
      <div className="container-fluid py-5">
        <div className="text-center">
          <h1 className="text-navy">Data Tidak Ditemukan</h1>
          <p className="text-muted">Jurusan yang Anda cari tidak tersedia.</p>
          <Link href="/jurusan" className="btn btn-simdam-navy mt-3">
            <i className="bi bi-arrow-left me-2"></i>Kembali ke Data Jurusan
          </Link>
        </div>
      </div>
    );
  }

  const jumlahMahasiswa = mahasiswa.filter((m) => m.jurusan_id === jurId).length;
  const jumlahMataKuliah = mataKuliah.filter((mk) => mk.jurusan_id === jurId).length;

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-0 text-gray-800">Detail Jurusan</h1>
          <p className="text-muted mb-0">Informasi lengkap jurusan</p>
        </div>
        <div className="d-flex gap-2">
          <Link href="/jurusan" className="btn btn-outline-secondary">
            <i className="bi bi-arrow-left me-2"></i>Kembali
          </Link>
          <Link href={`/jurusan/${jurId}/edit`} className="btn btn-outline-primary">
            <i className="bi bi-pencil me-2"></i>Ubah
          </Link>
        </div>
      </div>

      <div className="row">
        <div className="col-md-8">
          <div className="card card-simdam border-0 shadow-sm mb-4">
            <div className="card-body">
              <table className="table table-borderless">
                <tbody>
                  <tr>
                    <th scope="row" className="text-muted fw-bold" style={{ width: "40%" }}>
                      Kode Jurusan
                    </th>
                    <td>{data.kode_jurusan}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-muted fw-bold">
                      Nama Jurusan
                    </th>
                    <td>{data.nama_jurusan}</td>
                  </tr>
                  <tr>
                    <th scope="row" className="text-muted fw-bold">
                      Fakultas
                    </th>
                    <td>{data.fakultas}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card card-simdam border-0 shadow-sm mb-4">
            <div className="card-body text-center">
              <h3 className="text-navy fw-bold">{jumlahMahasiswa}</h3>
              <p className="text-muted small mb-2">Mahasiswa terdaftar</p>
              <h3 className="text-navy fw-bold">{jumlahMataKuliah}</h3>
              <p className="text-muted small mb-0">Mata kuliah</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
