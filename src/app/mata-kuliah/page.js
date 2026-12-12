"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import DataTable from "@/app/components/DataTable";
import { useDataStore } from "@/app/components/DataStore";

const columns = [
  { key: "kode_mk", label: "Kode MK" },
  { key: "nama_mata_kuliah", label: "Nama Mata Kuliah" },
  { key: "sks", label: "SKS" },
  { key: "semester", label: "Semester" },
  {
    key: "jurusan",
    label: "Jurusan",
    render: (row) => row.jurusan?.nama_jurusan || "-",
  },
];

export default function MataKuliahPage() {
  const router = useRouter();
  const { mataKuliah, deleteMataKuliah } = useDataStore();
  const [deletingId, setDeletingId] = useState(null);

  const handleRowAction = async (action, row) => {
    if (action === "edit") {
      router.push(`/mata-kuliah/${row.id}/edit`);
    } else if (action === "view") {
      router.push(`/mata-kuliah/${row.id}`);
    } else if (action === "delete") {
      if (window.confirm(`Yakin ingin menghapus mata kuliah "${row.nama_mata_kuliah}"?`)) {
        setDeletingId(row.id);
        try {
          await deleteMataKuliah(row.id);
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
          <h1 className="h3 mb-0 text-gray-800">Data Mata Kuliah</h1>
          <p className="text-muted mb-0">Kelola data mata kuliah</p>
        </div>
        <Link href="/mata-kuliah/create" className="btn btn-simdam-navy">
          <i className="bi bi-plus-lg me-2"></i>Tambah Mata Kuliah
        </Link>
      </div>

      <DataTable
        columns={columns}
        data={mataKuliah}
        onRowAction={handleRowAction}
        showView={true}
      />
    </div>
  );
}
