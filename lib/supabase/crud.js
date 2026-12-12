import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// ============================================
// SERVER-SIDE CRUD HELPER
// Untuk digunakan di Server Component
// ============================================
export async function getSupabaseServer() {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Cookie dapat diperbarui melalui middleware.
          }
        },
      },
    }
  );
}

// ============================================
// MAHASISWA
// ============================================
export async function fetchMahasiswa() {
  const supabase = await getSupabaseServer();
  const { data, error } = await supabase
    .from("mahasiswa")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function fetchMahasiswaById(id) {
  const supabase = await getSupabaseServer();
  const { data, error } = await supabase
    .from("mahasiswa")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data;
}

export async function createMahasiswa(data) {
  const supabase = await getSupabaseServer();
  const { data: newData, error } = await supabase
    .from("mahasiswa")
    .insert([data])
    .select()
    .single();
  if (error) throw error;
  return newData;
}

export async function updateMahasiswa(id, data) {
  const supabase = await getSupabaseServer();
  const { data: updatedData, error } = await supabase
    .from("mahasiswa")
    .update(data)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return updatedData;
}

export async function deleteMahasiswa(id) {
  const supabase = await getSupabaseServer();
  const { error } = await supabase.from("mahasiswa").delete().eq("id", id);
  if (error) throw error;
  return { success: true };
}

// ============================================
// JURUSAN
// ============================================
export async function fetchJurusan() {
  const supabase = await getSupabaseServer();
  const { data, error } = await supabase
    .from("jurusan")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function fetchJurusanById(id) {
  const supabase = await getSupabaseServer();
  const { data, error } = await supabase
    .from("jurusan")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data;
}

export async function createJurusan(data) {
  const supabase = await getSupabaseServer();
  const { data: newData, error } = await supabase
    .from("jurusan")
    .insert([data])
    .select()
    .single();
  if (error) throw error;
  return newData;
}

export async function updateJurusan(id, data) {
  const supabase = await getSupabaseServer();
  const { data: updatedData, error } = await supabase
    .from("jurusan")
    .update(data)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return updatedData;
}

export async function deleteJurusan(id) {
  const supabase = await getSupabaseServer();
  const { error } = await supabase.from("jurusan").delete().eq("id", id);
  if (error) throw error;
  return { success: true };
}

// ============================================
// MATA KULIAH
// ============================================
export async function fetchMataKuliah() {
  const supabase = await getSupabaseServer();
  const { data, error } = await supabase
    .from("mata_kuliah")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function fetchMataKuliahById(id) {
  const supabase = await getSupabaseServer();
  const { data, error } = await supabase
    .from("mata_kuliah")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data;
}

export async function createMataKuliah(data) {
  const supabase = await getSupabaseServer();
  const { data: newData, error } = await supabase
    .from("mata_kuliah")
    .insert([data])
    .select()
    .single();
  if (error) throw error;
  return newData;
}

export async function updateMataKuliah(id, data) {
  const supabase = await getSupabaseServer();
  const { data: updatedData, error } = await supabase
    .from("mata_kuliah")
    .update(data)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return updatedData;
}

export async function deleteMataKuliah(id) {
  const supabase = await getSupabaseServer();
  const { error } = await supabase.from("mata_kuliah").delete().eq("id", id);
  if (error) throw error;
  return { success: true };
}

// ============================================
// NILAI
// ============================================
export async function fetchNilai() {
  const supabase = await getSupabaseServer();
  const { data, error } = await supabase
    .from("nilai")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function fetchNilaiById(id) {
  const supabase = await getSupabaseServer();
  const { data, error } = await supabase
    .from("nilai")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data;
}

export async function createNilai(data) {
  const supabase = await getSupabaseServer();
  const { data: newData, error } = await supabase
    .from("nilai")
    .insert([data])
    .select()
    .single();
  if (error) throw error;
  return newData;
}

export async function updateNilai(id, data) {
  const supabase = await getSupabaseServer();
  const { data: updatedData, error } = await supabase
    .from("nilai")
    .update(data)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return updatedData;
}

export async function deleteNilai(id) {
  const supabase = await getSupabaseServer();
  const { error } = await supabase.from("nilai").delete().eq("id", id);
  if (error) throw error;
  return { success: true };
}

// ============================================
// KELAS
// ============================================
export async function fetchKelas() {
  const supabase = await getSupabaseServer();
  const { data, error } = await supabase
    .from("kelas")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function fetchKelasById(id) {
  const supabase = await getSupabaseServer();
  const { data, error } = await supabase
    .from("kelas")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data;
}

export async function createKelas(data) {
  const supabase = await getSupabaseServer();
  const { data: newData, error } = await supabase
    .from("kelas")
    .insert([data])
    .select()
    .single();
  if (error) throw error;
  return newData;
}

export async function updateKelas(id, data) {
  const supabase = await getSupabaseServer();
  const { data: updatedData, error } = await supabase
    .from("kelas")
    .update(data)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return updatedData;
}

export async function deleteKelas(id) {
  const supabase = await getSupabaseServer();
  const { error } = await supabase.from("kelas").delete().eq("id", id);
  if (error) throw error;
  return { success: true };
}

// ============================================
// PENGGUNA
// ============================================
export async function fetchPengguna() {
  const supabase = await getSupabaseServer();
  const { data, error } = await supabase
    .from("pengguna")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function fetchPenggunaById(id) {
  const supabase = await getSupabaseServer();
  const { data, error } = await supabase
    .from("pengguna")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data;
}

export async function createPengguna(data) {
  const supabase = await getSupabaseServer();
  const { data: newData, error } = await supabase
    .from("pengguna")
    .insert([data])
    .select()
    .single();
  if (error) throw error;
  return newData;
}

export async function updatePengguna(id, data) {
  const supabase = await getSupabaseServer();
  const { data: updatedData, error } = await supabase
    .from("pengguna")
    .update(data)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return updatedData;
}

export async function deletePengguna(id) {
  const supabase = await getSupabaseServer();
  const { error } = await supabase.from("pengguna").delete().eq("id", id);
  if (error) throw error;
  return { success: true };
}