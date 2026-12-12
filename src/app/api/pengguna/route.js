import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { createClient as createServerClient } from "@/lib/supabase/server";

// API server-side untuk membuat akun pengguna baru (Supabase Auth Admin API).
// SERVICE_ROLE_KEY HANYA digunakan di sini (server), tidak pernah ke browser.
export async function POST(request) {
  // 1. Verifikasi pemanggil sudah login
  const authed = await createServerClient();
  const {
    data: { user },
  } = await authed.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Tidak terautentikasi." }, { status: 401 });
  }

  // 2. Verifikasi pemanggil ber-role admin (cek tabel pengguna)
  const { data: profile } = await authed
    .from("pengguna")
    .select("role")
    .eq("id", user.id)
    .single();
  if (!profile || profile.role !== "admin") {
    return NextResponse.json(
      { error: "Hanya admin yang dapat membuat pengguna baru." },
      { status: 403 }
    );
  }

  // 3. Validasi input
  const body = await request.json().catch(() => null);
  const { nama_lengkap, email, role, status, password } = body || {};
  if (!nama_lengkap || !email || !role || !password) {
    return NextResponse.json(
      { error: "Nama, email, role, dan password wajib diisi." },
      { status: 400 }
    );
  }
  if (password.length < 8) {
    return NextResponse.json(
      { error: "Password minimal 8 karakter." },
      { status: 400 }
    );
  }
  const validRoles = ["admin", "operator", "dosen", "mahasiswa"];
  if (!validRoles.includes(role)) {
    return NextResponse.json({ error: "Role tidak valid." }, { status: 400 });
  }

  // 4. Buat akun via Admin API (service role, server-only)
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceKey) {
    return NextResponse.json(
      {
        error:
          "SUPABASE_SERVICE_ROLE_KEY belum dikonfigurasi di environment server. Tambahkan key tersebut (server-only) di .env.local / Vercel.",
      },
      { status: 500 }
    );
  }

  const admin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    serviceKey,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );

  const { data: created, error: createError } =
    await admin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { nama_lengkap, role },
    });

  if (createError) {
    const msg = /already registered|already exists/i.test(createError.message)
      ? "Email sudah terdaftar."
      : createError.message;
    return NextResponse.json({ error: msg }, { status: 400 });
  }

  // 5. Buat baris profil di tabel pengguna (id = auth.users.id)
  const { error: profileError } = await admin.from("pengguna").insert([
    {
      id: created.user.id,
      nama_lengkap,
      email,
      role,
      status: status || "Aktif",
    },
  ]);

  if (profileError) {
    return NextResponse.json(
      {
        error: `Akun Auth dibuat tetapi profil gagal disimpan: ${profileError.message}`,
      },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true, id: created.user.id });
}
