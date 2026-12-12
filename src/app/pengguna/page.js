"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import DataTable from "@/app/components/DataTable";
import { useDataStore } from "@/app/components/DataStore";

const columns = [
  { key: "nama_lengkap", label: "Nama" },
  { key: "email", label: "Email" },
  {
    key: "role",
    label: "Role",
    render: (row) => (
      <span className="badge bg-info text-dark">{row.role}</span>
    ),
  },
  {
    key: "status",
    label: "Status",
    render: (row) => (
      <span className={`badge ${row.status === "Aktif" ? "bg-success" : "bg-secondary"}`}>
        {row.status}
      </span>
    ),
  },
];

export default function PenggunaPage() {
  const router = useRouter();
  const { pengguna, deletePengguna } = useDataStore();
  const [deletingId, setDeletingId] = useState(null);

  const handleRowAction = async (action, row) => {
    if (action === "edit") {
      router.push(`/pengguna/${row.id}/edit`);
    } else if (action === "view") {
      router.push(`/pengguna/${row.id}`);
    } else if (action === "delete") {
      if (window.confirm(`Yakin ingin menghapus pengguna "${row.nama_lengkap}"? Catatan: user Supabase Auth terkait tidak ikut terhapus.`)) {
        setDeletingId(row.id);
        try {
          await deletePengguna(row.id);
        } catch {
          // error ditampilkan via toast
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
          <h1 className="h3 mb-0 text-gray-800">Data Pengguna</h1>
          <p className="text-muted mb-0">Kelola data pengguna sistem</p>
        </div>
        <Link href="/pengguna/create" className="btn btn-simdam-navy">
          <i className="bi bi-plus-lg me-2"></i>Tambah Pengguna
        </Link>
      </div>

      <DataTable
        columns={columns}
        data={pengguna}
        onRowAction={handleRowAction}
        showView={true}
      />
    </div>
  );
}
