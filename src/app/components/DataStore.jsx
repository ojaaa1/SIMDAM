"use client";

import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { getSupabaseClient } from "@/lib/supabase/crud-client";

const DataStoreContext = createContext(null);

// Query dengan relasi (foreign key) sesuai skema Supabase yang sebenarnya
const QUERIES = {
  mahasiswa: "mahasiswa(id, nim, nama_lengkap, email, jurusan_id, kelas_id, status, created_at, jurusan:jurusan_id(id, kode_jurusan, nama_jurusan, fakultas), kelas:kelas_id(id, kode_kelas, nama_kelas, tahun_ajaran, semester, kapasitas))",
  jurusan: "jurusan(id, kode_jurusan, nama_jurusan, fakultas, created_at)",
  mata_kuliah: "mata_kuliah(id, kode_mk, nama_mata_kuliah, sks, semester, jurusan_id, created_at, jurusan:jurusan_id(id, kode_jurusan, nama_jurusan))",
  nilai: "nilai(id, nim, kode_mk, nilai, grade, semester, tahun_ajaran, created_at, mahasiswa:nim(nim, nama_lengkap), mata_kuliah:kode_mk(kode_mk, nama_mata_kuliah, sks))",
  kelas: "kelas(id, kode_kelas, nama_kelas, tahun_ajaran, semester, kapasitas, created_at)",
  pengguna: "pengguna(id, nama_lengkap, email, role, status, created_at)",
};

async function fetchFromSupabase(tableName) {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from(tableName)
    .select(QUERIES[tableName] || "*")
    .order("created_at", { ascending: false });
  if (error) {
    console.error(`Error fetching ${tableName}:`, error);
    return [];
  }
  return data || [];
}

async function insertToSupabase(tableName, data) {
  const supabase = getSupabaseClient();
  const { data: newData, error } = await supabase
    .from(tableName)
    .insert([data])
    .select()
    .single();
  if (error) throw error;
  return newData;
}

async function updateInSupabase(tableName, id, data) {
  const supabase = getSupabaseClient();
  const { data: updatedData, error } = await supabase
    .from(tableName)
    .update(data)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return updatedData;
}

async function deleteFromSupabase(tableName, id) {
  const supabase = getSupabaseClient();
  const { error } = await supabase.from(tableName).delete().eq("id", id);
  if (error) throw error;
  return { success: true };
}

export function DataStoreProvider({ children }) {
  const [mahasiswa, setMahasiswa] = useState([]);
  const [jurusan, setJurusan] = useState([]);
  const [mataKuliah, setMataKuliah] = useState([]);
  const [nilai, setNilai] = useState([]);
  const [kelas, setKelas] = useState([]);
  const [pengguna, setPengguna] = useState([]);
  const [notification, setNotification] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    async function loadData() {
      const [mhs, jur, mk, nil, kls, pg] = await Promise.all([
        fetchFromSupabase("mahasiswa"),
        fetchFromSupabase("jurusan"),
        fetchFromSupabase("mata_kuliah"),
        fetchFromSupabase("nilai"),
        fetchFromSupabase("kelas"),
        fetchFromSupabase("pengguna"),
      ]);
      setMahasiswa(mhs);
      setJurusan(jur);
      setMataKuliah(mk);
      setNilai(nil);
      setKelas(kls);
      setPengguna(pg);
      setIsLoaded(true);
    }
    loadData();
  }, []);

  const showNotification = useCallback((type, message, title = "") => {
    const id = Date.now();
    setNotification({ id, type, message, title });
    setTimeout(() => setNotification(null), 5000);
  }, []);

  const hideNotification = useCallback((id) => {
    setNotification((prev) => (prev && prev.id === id ? null : prev));
  }, []);

  // Helper: wrapper CRUD + toast error otomatis
  const runCrud = useCallback(
    async (fn, successMsg, reloadData, onError) => {
      try {
        const result = await fn();
        showNotification("success", successMsg);
        if (reloadData) await reloadData();
        return result;
      } catch (error) {
        console.error("CRUD error:", error);
        let pesan = error.message || "Terjadi kesalahan.";
        if (error.code === "23505" || /duplicate key/i.test(pesan)) {
          pesan = "Data dengan kode/NIM/email tersebut sudah ada (duplikat).";
        } else if (error.code === "23503" || /foreign key/i.test(pesan)) {
          pesan = "Data masih dipakai di tabel lain, tidak bisa diubah/dihapus.";
        } else if (/row-level security/i.test(pesan)) {
          pesan = "Akses ditolak oleh kebijakan keamanan database (RLS).";
        }
        showNotification("danger", pesan, "Gagal");
        if (onError) onError(error);
        throw error;
      }
    },
    [showNotification]
  );

  // Reload data satu tabel dari database
  const reloadTable = useCallback(async (tableName) => {
    const data = await fetchFromSupabase(tableName);
    const setters = {
      mahasiswa: setMahasiswa,
      jurusan: setJurusan,
      mata_kuliah: setMataKuliah,
      nilai: setNilai,
      kelas: setKelas,
      pengguna: setPengguna,
    };
    setters[tableName](data);
  }, []);

  // ============================================
  // MAHASISWA CRUD
  // ============================================
  const addMahasiswa = useCallback(
    (data) =>
      runCrud(
        () => insertToSupabase("mahasiswa", data),
        "Data mahasiswa berhasil disimpan.",
        () => reloadTable("mahasiswa")
      ),
    [runCrud, reloadTable]
  );

  const updateMahasiswa = useCallback(
    (id, data) =>
      runCrud(
        () => updateInSupabase("mahasiswa", id, data),
        "Data mahasiswa berhasil diubah.",
        () => reloadTable("mahasiswa")
      ),
    [runCrud, reloadTable]
  );

  const deleteMahasiswa = useCallback(
    (id) =>
      runCrud(
        () => deleteFromSupabase("mahasiswa", id),
        "Data mahasiswa berhasil dihapus.",
        () => reloadTable("mahasiswa")
      ),
    [runCrud, reloadTable]
  );

  // ============================================
  // JURUSAN CRUD
  // ============================================
  const addJurusan = useCallback(
    (data) =>
      runCrud(
        () => insertToSupabase("jurusan", data),
        "Data jurusan berhasil disimpan.",
        () => reloadTable("jurusan")
      ),
    [runCrud, reloadTable]
  );

  const updateJurusan = useCallback(
    (id, data) =>
      runCrud(
        () => updateInSupabase("jurusan", id, data),
        "Data jurusan berhasil diubah.",
        () => reloadTable("jurusan")
      ),
    [runCrud, reloadTable]
  );

  const deleteJurusan = useCallback(
    (id) =>
      runCrud(
        () => deleteFromSupabase("jurusan", id),
        "Data jurusan berhasil dihapus.",
        () => reloadTable("jurusan")
      ),
    [runCrud, reloadTable]
  );

  // ============================================
  // MATA KULIAH CRUD
  // ============================================
  const addMataKuliah = useCallback(
    (data) =>
      runCrud(
        () => insertToSupabase("mata_kuliah", data),
        "Data mata kuliah berhasil disimpan.",
        () => reloadTable("mata_kuliah")
      ),
    [runCrud, reloadTable]
  );

  const updateMataKuliah = useCallback(
    (id, data) =>
      runCrud(
        () => updateInSupabase("mata_kuliah", id, data),
        "Data mata kuliah berhasil diubah.",
        () => reloadTable("mata_kuliah")
      ),
    [runCrud, reloadTable]
  );

  const deleteMataKuliah = useCallback(
    (id) =>
      runCrud(
        () => deleteFromSupabase("mata_kuliah", id),
        "Data mata kuliah berhasil dihapus.",
        () => reloadTable("mata_kuliah")
      ),
    [runCrud, reloadTable]
  );

  // ============================================
  // NILAI CRUD
  // ============================================
  const addNilai = useCallback(
    (data) =>
      runCrud(
        () => insertToSupabase("nilai", data),
        "Data nilai berhasil disimpan.",
        () => reloadTable("nilai")
      ),
    [runCrud, reloadTable]
  );

  const updateNilai = useCallback(
    (id, data) =>
      runCrud(
        () => updateInSupabase("nilai", id, data),
        "Data nilai berhasil diubah.",
        () => reloadTable("nilai")
      ),
    [runCrud, reloadTable]
  );

  const deleteNilai = useCallback(
    (id) =>
      runCrud(
        () => deleteFromSupabase("nilai", id),
        "Data nilai berhasil dihapus.",
        () => reloadTable("nilai")
      ),
    [runCrud, reloadTable]
  );

  // ============================================
  // KELAS CRUD
  // ============================================
  const addKelas = useCallback(
    (data) =>
      runCrud(
        () => insertToSupabase("kelas", data),
        "Data kelas berhasil disimpan.",
        () => reloadTable("kelas")
      ),
    [runCrud, reloadTable]
  );

  const updateKelas = useCallback(
    (id, data) =>
      runCrud(
        () => updateInSupabase("kelas", id, data),
        "Data kelas berhasil diubah.",
        () => reloadTable("kelas")
      ),
    [runCrud, reloadTable]
  );

  const deleteKelas = useCallback(
    (id) =>
      runCrud(
        () => deleteFromSupabase("kelas", id),
        "Data kelas berhasil dihapus.",
        () => reloadTable("kelas")
      ),
    [runCrud, reloadTable]
  );

  // ============================================
  // PENGGUNA CRUD
  // ============================================
  const addPengguna = useCallback(
    (data) =>
      runCrud(
        () => insertToSupabase("pengguna", data),
        "Data pengguna berhasil disimpan.",
        () => reloadTable("pengguna")
      ),
    [runCrud, reloadTable]
  );

  const updatePengguna = useCallback(
    (id, data) =>
      runCrud(
        () => updateInSupabase("pengguna", id, data),
        "Data pengguna berhasil diubah.",
        () => reloadTable("pengguna")
      ),
    [runCrud, reloadTable]
  );

  const deletePengguna = useCallback(
    (id) =>
      runCrud(
        () => deleteFromSupabase("pengguna", id),
        "Data pengguna berhasil dihapus.",
        () => reloadTable("pengguna")
      ),
    [runCrud, reloadTable]
  );

  const value = {
    mahasiswa,
    jurusan,
    mataKuliah,
    nilai,
    kelas,
    pengguna,
    isLoaded,
    reloadTable,
    notification,
    showNotification,
    hideNotification,
    addMahasiswa,
    updateMahasiswa,
    deleteMahasiswa,
    addJurusan,
    updateJurusan,
    deleteJurusan,
    addMataKuliah,
    updateMataKuliah,
    deleteMataKuliah,
    addNilai,
    updateNilai,
    deleteNilai,
    addKelas,
    updateKelas,
    deleteKelas,
    addPengguna,
    updatePengguna,
    deletePengguna,
  };

  return <DataStoreContext.Provider value={value}>{children}</DataStoreContext.Provider>;
}

export function useDataStore() {
  const context = useContext(DataStoreContext);
  if (!context) {
    // Fallback untuk SSR: return empty data tanpa provider
    return {
      mahasiswa: [],
      jurusan: [],
      mataKuliah: [],
      nilai: [],
      kelas: [],
      pengguna: [],
      isLoaded: false,
      reloadTable: () => null,
      addMahasiswa: () => null,
      updateMahasiswa: () => null,
      deleteMahasiswa: () => null,
      addJurusan: () => null,
      updateJurusan: () => null,
      deleteJurusan: () => null,
      addMataKuliah: () => null,
      updateMataKuliah: () => null,
      deleteMataKuliah: () => null,
      addNilai: () => null,
      updateNilai: () => null,
      deleteNilai: () => null,
      addKelas: () => null,
      updateKelas: () => null,
      deleteKelas: () => null,
      addPengguna: () => null,
      updatePengguna: () => null,
      deletePengguna: () => null,
      notification: null,
      showNotification: () => null,
      hideNotification: () => null,
    };
  }
  return context;
}
