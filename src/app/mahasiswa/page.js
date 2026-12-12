"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import DataTable from "@/app/components/DataTable";
import { useDataStore } from "@/app/components/DataStore";

const columns = [
  { key: "nim", label: "NIM" },
  { key: "nama_lengkap", label: "Nama Lengkap" },
  { key: "email", label: "Email" },
  {
    key: "jurusan",
    label: "Jurusan",
    render: (row) => row.jurusan?.nama_jurusan || "-",
  },
  {
    key: "kelas",
    label: "Kelas",
    render: (row) => row.kelas?.nama_kelas || "-",
  },
  {
    key: "status",
    label: "Status",
    render: (row) => (
      <span className={`badge ${row.status === "Aktif" ? "bg-success" : "bg-warning text-dark"}`}>
        {row.status || "-"}
      </span>
    ),
  },
];

export default function MahasiswaPage() {
  const router = useRouter();
  const { mahasiswa, deleteMahasiswa, showNotification } = useDataStore();
  const [deletingId, setDeletingId] = useState(null);

  const handleRowAction = async (action, row) => {
    if (action === "edit") {
      router.push(`/mahasiswa/${row.id}/edit`);
    } else if (action === "view") {
      router.push(`/mahasiswa/${row.id}`);
    } else if (action === "delete") {
      if (window.confirm(`Yakin ingin menghapus mahasiswa "${row.nama_lengkap}" (NIM ${row.nim})?`)) {
        setDeletingId(row.id);
        try {
          await deleteMahasiswa(row.id);
        } catch {
          // error sudah ditampilkan lewat toast
        } finally {
          setDeletingId(null);
        }
      }
    }
  };

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-0 text-gray-800">Data Mahasiswa</h1>
          <p className="text-muted mb-0">Kelola data mahasiswa terdaftar</p>
        </div>
        <Link href="/mahasiswa/create" className="btn btn-simdam-navy">
          <i className="bi bi-plus-lg me-2"></i>Tambah Mahasiswa
        </Link>
      </div>

      <DataTable
        columns={columns}
        data={mahasiswa}
        onRowAction={handleRowAction}
        showView={true}
      />
    </div>
  );
}
