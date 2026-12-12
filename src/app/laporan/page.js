"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useDataStore } from "@/app/components/DataStore";
import { hitungGrade } from "@/app/lib/grade";

// Helper: unduh data sebagai CSV
function downloadCSV(rows, filename) {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const csv = [
    headers.join(","),
    ...rows.map((r) =>
      headers
        .map((h) => {
          const v = r[h] == null ? "" : String(r[h]);
          return v.includes(",") || v.includes('"') ? `"${v.replace(/"/g, '""')}"` : v;
        })
        .join(",")
    ),
  ].join("\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

const TABS = [
  { key: "mahasiswa", label: "Data Mahasiswa" },
  { key: "nilai", label: "Data Nilai" },
  { key: "status", label: "Statistik Status Mahasiswa" },
];

export default function LaporanPage() {
  const { mahasiswa, jurusan, mataKuliah, kelas, nilai, isLoaded } = useDataStore();
  const [tab, setTab] = useState("mahasiswa");

  // Statistik status mahasiswa
  const statistikStatus = useMemo(() => {
    const statuses = ["Aktif", "Cuti", "Lulus", "Nonaktif"];
    return statuses.map((s) => ({
      status: s,
      jumlah: mahasiswa.filter((m) => m.status === s).length,
    }));
  }, [mahasiswa]);

  const rowsMahasiswa = useMemo(
    () =>
      mahasiswa.map((m) => ({
        NIM: m.nim,
        "Nama Lengkap": m.nama_lengkap,
        Email: m.email,
        Jurusan: m.jurusan?.nama_jurusan || "",
        Kelas: m.kelas?.nama_kelas || "",
        Status: m.status,
      })),
    [mahasiswa]
  );

  const rowsNilai = useMemo(
    () =>
      nilai.map((n) => ({
        NIM: n.nim,
        Nama: n.mahasiswa?.nama_lengkap || "",
        "Kode MK": n.kode_mk,
        "Mata Kuliah": n.mata_kuliah?.nama_mata_kuliah || "",
        Nilai: n.nilai,
        Grade: n.grade,
        Semester: n.semester,
        "Tahun Ajaran": n.tahun_ajaran,
      })),
    [nilai]
  );

  const handleExport = () => {
    if (tab === "mahasiswa") downloadCSV(rowsMahasiswa, "laporan-mahasiswa.csv");
    else if (tab === "nilai") downloadCSV(rowsNilai, "laporan-nilai.csv");
    else downloadCSV(statistikStatus, "laporan-status-mahasiswa.csv");
  };

  if (!isLoaded) {
    return (
      <div className="container-fluid text-center py-5">
        <span className="spinner-border text-primary"></span>
        <p className="text-muted mt-3">Memuat data laporan...</p>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-0 text-gray-800">Laporan</h1>
          <p className="text-muted mb-0">Laporan dan rekapitulasi data akademik</p>
        </div>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-secondary" onClick={handleExport}>
            <i className="bi bi-download me-2"></i>Ekspor CSV
          </button>
          <button className="btn btn-primary" onClick={() => window.print()}>
            <i className="bi bi-printer me-2"></i>Cetak Laporan
          </button>
        </div>
      </div>

      {/* Ringkasan */}
      <div className="row g-3 mb-4">
        {[
          { label: "Mahasiswa", value: mahasiswa.length, icon: "bi-people" },
          { label: "Jurusan", value: jurusan.length, icon: "bi-building" },
          { label: "Mata Kuliah", value: mataKuliah.length, icon: "bi-book" },
          { label: "Kelas", value: kelas.length, icon: "bi-layout-grid" },
          { label: "Nilai Tercatat", value: nilai.length, icon: "bi-journal-check" },
        ].map((s) => (
          <div className="col-md-4 col-lg col-6" key={s.label}>
            <div className="card card-simdam border-0 shadow-sm">
              <div className="card-body d-flex align-items-center">
                <i className={`bi ${s.icon} fs-3 text-primary me-3`}></i>
                <div>
                  <h4 className="mb-0 fw-bold">{s.value}</h4>
                  <small className="text-muted">{s.label}</small>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tab laporan */}
      <ul className="nav nav-tabs mb-3">
        {TABS.map((t) => (
          <li className="nav-item" key={t.key}>
            <button
              className={`nav-link ${tab === t.key ? "active" : ""}`}
              onClick={() => setTab(t.key)}
            >
              {t.label}
            </button>
          </li>
        ))}
      </ul>

      {tab === "mahasiswa" && (
        <div className="card card-simdam border-0 shadow-sm">
          <div className="card-body">
            <h5 className="card-title fw-bold mb-3">Data Mahasiswa ({rowsMahasiswa.length})</h5>
            {rowsMahasiswa.length === 0 ? (
              <p className="text-muted text-center py-4 mb-0">Belum ada data mahasiswa.</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>NIM</th>
                      <th>Nama Lengkap</th>
                      <th>Email</th>
                      <th>Jurusan</th>
                      <th>Kelas</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rowsMahasiswa.map((r, i) => (
                      <tr key={i}>
                        <td>{r.NIM}</td>
                        <td>{r["Nama Lengkap"]}</td>
                        <td>{r.Email}</td>
                        <td>{r.Jurusan}</td>
                        <td>{r.Kelas}</td>
                        <td>{r.Status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {tab === "nilai" && (
        <div className="card card-simdam border-0 shadow-sm">
          <div className="card-body">
            <h5 className="card-title fw-bold mb-3">Data Nilai ({rowsNilai.length})</h5>
            {rowsNilai.length === 0 ? (
              <p className="text-muted text-center py-4 mb-0">Belum ada data nilai.</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>NIM</th>
                      <th>Nama</th>
                      <th>Mata Kuliah</th>
                      <th>Nilai</th>
                      <th>Grade</th>
                      <th>Semester</th>
                      <th>Tahun Ajaran</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rowsNilai.map((r, i) => (
                      <tr key={i}>
                        <td>{r.NIM}</td>
                        <td>{r.Nama}</td>
                        <td>{r["Mata Kuliah"]}</td>
                        <td className="fw-bold">{r.Nilai}</td>
                        <td><span className="badge bg-primary">{r.Grade}</span></td>
                        <td>{r.Semester}</td>
                        <td>{r["Tahun Ajaran"]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {tab === "status" && (
        <div className="card card-simdam border-0 shadow-sm">
          <div className="card-body">
            <h5 className="card-title fw-bold mb-3">Statistik Mahasiswa berdasarkan Status</h5>
            <div className="table-responsive">
              <table className="table align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Status</th>
                    <th>Jumlah</th>
                    <th style={{ width: "40%" }}>Proporsi</th>
                  </tr>
                </thead>
                <tbody>
                  {statistikStatus.map((s) => (
                    <tr key={s.status}>
                      <td>{s.status}</td>
                      <td className="fw-bold">{s.jumlah}</td>
                      <td>
                        <div className="progress">
                          <div
                            className="progress-bar bg-primary"
                            style={{
                              width: `${mahasiswa.length ? (s.jumlah / mahasiswa.length) * 100 : 0
                                }%`,
                            }}
                          ></div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
