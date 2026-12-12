"use client";

import { useMemo } from "react";
import Link from "next/link";
import StatCard from "@/app/components/StatCard";
import { useDataStore } from "@/app/components/DataStore";
import { hitungGrade } from "@/app/lib/grade";

export default function DashboardPage() {
  const { mahasiswa, jurusan, mataKuliah, kelas, pengguna, nilai, isLoaded } =
    useDataStore();

  const stats = useMemo(
    () => [
      {
        title: "Total Mahasiswa",
        value: mahasiswa.length.toLocaleString("id-ID"),
        icon: "bi-people",
        variant: "navy",
      },
      {
        title: "Total Jurusan",
        value: jurusan.length.toLocaleString("id-ID"),
        icon: "bi-building",
        variant: "blue",
      },
      {
        title: "Total Mata Kuliah",
        value: mataKuliah.length.toLocaleString("id-ID"),
        icon: "bi-book",
        variant: "green",
      },
      {
        title: "Total Kelas",
        value: kelas.length.toLocaleString("id-ID"),
        icon: "bi-layout-grid",
        variant: "orange",
      },
      {
        title: "Total Pengguna",
        value: pengguna.length.toLocaleString("id-ID"),
        icon: "bi-person-badge",
        variant: "navy",
      },
      {
        title: "Total Nilai Tercatat",
        value: nilai.length.toLocaleString("id-ID"),
        icon: "bi-journal-check",
        variant: "blue",
      },
    ],
    [mahasiswa, jurusan, mataKuliah, kelas, pengguna, nilai]
  );

  // Grafik: jumlah mahasiswa per jurusan (data aktual)
  const chartData = useMemo(() => {
    return jurusan
      .map((j) => ({
        label: j.kode_jurusan || j.nama_jurusan,
        value: mahasiswa.filter((m) => m.jurusan_id === j.id).length,
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  }, [jurusan, mahasiswa]);

  const maxValue = chartData.length ? Math.max(...chartData.map((c) => c.value)) : 0;

  const recentStudents = useMemo(
    () => mahasiswa.slice(0, 5),
    [mahasiswa]
  );

  if (!isLoaded) {
    return (
      <div className="container-fluid text-center py-5">
        <span className="spinner-border text-primary" style={{ width: "3rem", height: "3rem" }}></span>
        <p className="text-muted mt-3">Memuat data dashboard...</p>
      </div>
    );
  }

  const isEmpty =
    mahasiswa.length === 0 &&
    jurusan.length === 0 &&
    mataKuliah.length === 0 &&
    kelas.length === 0;

  return (
    <div className="container-fluid">
      {/* Dashboard Header */}
      <div className="dashboard-header">
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div>
            <h1 className="dashboard-title">Dashboard</h1>
            <p className="dashboard-subtitle">
              Selamat datang di sistem manajemen data mahasiswa SIMDAM
            </p>
          </div>
          <Link href="/mahasiswa" className="btn btn-simdam-navy px-4 py-2">
            <i className="bi bi-arrow-right me-2"></i>Kelola Data
          </Link>
        </div>
      </div>

      {isEmpty && (
        <div className="alert alert-info">
          <i className="bi bi-info-circle me-2"></i>
          Database masih kosong. Mulai dengan{" "}
          <Link href="/jurusan/create">menambah jurusan</Link>, lalu kelas,
          mata kuliah, dan mahasiswa.
        </div>
      )}

      {/* Statistik Cards */}
      <div className="row g-4 mb-4">
        {stats.map((stat) => (
          <div key={stat.title} className="col-xl-2 col-md-4 col-sm-6">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              variant={stat.variant}
            />
          </div>
        ))}
      </div>

      {/* Grafik dan Tabel */}
      <div className="row g-4">
        {/* Grafik Mahasiswa per Jurusan */}
        <div className="col-lg-8">
          <div className="section-card">
            <div className="card-header">
              <h5 className="card-title">
                <i className="bi bi-graph-up text-navy"></i> Jumlah Mahasiswa per Jurusan
              </h5>
            </div>
            <div className="card-body p-0">
              <div className="chart-container">
                {chartData.length === 0 ? (
                  <p className="text-muted text-center py-5 mb-0">
                    Belum ada data jurusan/mahasiswa untuk ditampilkan.
                  </p>
                ) : (
                  <div className="chart-bar">
                    {chartData.map((item) => {
                      const percentage = maxValue
                        ? ((item.value / maxValue) * 100).toFixed(1)
                        : 0;
                      return (
                        <div key={item.label} className="chart-bar-item">
                          <div
                            className="chart-bar-fill bg-navy"
                            style={{ height: `${percentage}%` }}
                          >
                            <span className="chart-bar-value">{item.value}</span>
                          </div>
                          <span className="chart-bar-label">{item.label}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Tabel Mahasiswa Terbaru */}
        <div className="col-lg-4">
          <div className="section-card">
            <div className="card-header">
              <h5 className="card-title">
                <i className="bi bi-people text-navy"></i> Mahasiswa Terbaru
              </h5>
            </div>
            <div className="card-body p-0">
              {recentStudents.length === 0 ? (
                <p className="text-muted text-center py-5 mb-0">
                  Belum ada data mahasiswa.
                </p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-simdam table-hover mb-0 align-middle">
                    <thead>
                      <tr>
                        <th scope="col" style={{ width: "45%" }}>Nama</th>
                        <th scope="col" style={{ width: "30%" }}>Kelas</th>
                        <th scope="col" style={{ width: "25%" }}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentStudents.map((mhs) => (
                        <tr key={mhs.id}>
                          <td>
                            <div className="d-flex align-items-center">
                              <div className="bg-navy-light rounded-circle d-flex align-items-center justify-content-center me-2" style={{ width: 32, height: 32 }}>
                                <i className="bi bi-person text-navy" style={{ fontSize: "0.9rem" }}></i>
                              </div>
                              <div>
                                <div className="small fw-bold text-navy">{mhs.nama_lengkap}</div>
                                <div className="text-muted smaller">{mhs.nim}</div>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className="badge bg-light text-navy border">
                              {mhs.kelas?.nama_kelas || "-"}
                            </span>
                          </td>
                          <td>
                            <span
                              className={`badge ${mhs.status === "Aktif" ? "bg-success" : "bg-warning text-dark"}`}
                            >
                              {mhs.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              <div className="p-3 border-top">
                <Link href="/mahasiswa" className="btn btn-outline-simdam-navy w-100 btn-sm">
                  <i className="bi bi-people me-2"></i>Lihat Semua Mahasiswa
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
