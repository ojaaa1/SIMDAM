"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import DataTable from "@/app/components/DataTable";
import { useDataStore } from "@/app/components/DataStore";

const columns = [
  { key: "nim", label: "NIM" },
  {
    key: "mahasiswa",
    label: "Nama Mahasiswa",
    render: (row) => row.mahasiswa?.nama_lengkap || "-",
  },
  {
    key: "mata_kuliah",
    label: "Mata Kuliah",
    render: (row) => row.mata_kuliah?.nama_mata_kuliah || row.kode_mk,
  },
  { key: "nilai", label: "Nilai" },
  {
    key: "grade",
    label: "Grade",
    render: (row) => <span className="badge bg-primary">{row.grade}</span>,
  },
  { key: "semester", label: "Semester" },
];

export default function NilaiPage() {
  const router = useRouter();
  const { nilai, deleteNilai } = useDataStore();
  const [deletingId, setDeletingId] = useState(null);

  const handleRowAction = async (action, row) => {
    if (action === "edit") {
      router.push(`/nilai/${row.id}/edit`);
    } else if (action === "view") {
      router.push(`/nilai/${row.id}`);
    } else if (action === "delete") {
      if (window.confirm(`Yakin ingin menghapus nilai NIM ${row.nim} untuk ${row.mata_kuliah?.nama_mata_kuliah || row.kode_mk}?`)) {
        setDeletingId(row.id);
        try {
          await deleteNilai(row.id);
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
          <h1 className="h3 mb-0 text-gray-800">Data Nilai</h1>
          <p className="text-muted mb-0">Input dan kelola nilai mahasiswa</p>
        </div>
        <Link href="/nilai/create" className="btn btn-simdam-navy">
          <i className="bi bi-plus-lg me-2"></i>Input Nilai
        </Link>
      </div>

      <DataTable
        columns={columns}
        data={nilai}
        onRowAction={handleRowAction}
        showView={true}
      />
    </div>
  );
}
