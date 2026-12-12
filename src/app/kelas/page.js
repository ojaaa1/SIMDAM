"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import DataTable from "@/app/components/DataTable";
import { useDataStore } from "@/app/components/DataStore";

const columns = [
  { key: "kode_kelas", label: "Kode Kelas" },
  { key: "nama_kelas", label: "Nama Kelas" },
  { key: "tahun_ajaran", label: "Tahun Ajaran" },
  { key: "semester", label: "Semester" },
  { key: "kapasitas", label: "Kapasitas" },
];

export default function KelasPage() {
  const router = useRouter();
  const { kelas, deleteKelas, mahasiswa } = useDataStore();
  const [deletingId, setDeletingId] = useState(null);

  const handleRowAction = async (action, row) => {
    if (action === "edit") {
      router.push(`/kelas/${row.id}/edit`);
    } else if (action === "view") {
      router.push(`/kelas/${row.id}`);
    } else if (action === "delete") {
      const terisi = mahasiswa.filter((m) => m.kelas_id === row.id).length;
      if (window.confirm(`Yakin ingin menghapus kelas "${row.nama_kelas}"?${terisi > 0 ? ` Kelas ini berisi ${terisi} mahasiswa.` : ""}`)) {
        setDeletingId(row.id);
        try {
          await deleteKelas(row.id);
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
          <h1 className="h3 mb-0 text-gray-800">Data Kelas</h1>
          <p className="text-muted mb-0">Kelola data kelas</p>
        </div>
        <Link href="/kelas/create" className="btn btn-simdam-navy">
          <i className="bi bi-plus-lg me-2"></i>Tambah Kelas
        </Link>
      </div>

      <DataTable
        columns={columns}
        data={kelas}
        onRowAction={handleRowAction}
        showView={true}
      />
    </div>
  );
}
