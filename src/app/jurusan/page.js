"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import DataTable from "@/app/components/DataTable";
import { useDataStore } from "@/app/components/DataStore";

const columns = [
  { key: "kode_jurusan", label: "Kode Jurusan" },
  { key: "nama_jurusan", label: "Nama Jurusan" },
  { key: "fakultas", label: "Fakultas" },
];

export default function JurusanPage() {
  const router = useRouter();
  const { jurusan, deleteJurusan } = useDataStore();
  const [deletingId, setDeletingId] = useState(null);

  const handleRowAction = async (action, row) => {
    if (action === "edit") {
      router.push(`/jurusan/${row.id}/edit`);
    } else if (action === "view") {
      router.push(`/jurusan/${row.id}`);
    } else if (action === "delete") {
      if (window.confirm(`Yakin ingin menghapus jurusan "${row.nama_jurusan}"?`)) {
        setDeletingId(row.id);
        try {
          await deleteJurusan(row.id);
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
          <h1 className="h3 mb-0 text-gray-800">Data Jurusan</h1>
          <p className="text-muted mb-0">Kelola data jurusan</p>
        </div>
        <Link href="/jurusan/create" className="btn btn-simdam-navy">
          <i className="bi bi-plus-lg me-2"></i>Tambah Jurusan
        </Link>
      </div>

      <DataTable
        columns={columns}
        data={jurusan}
        onRowAction={handleRowAction}
        showView={true}
      />
    </div>
  );
}
