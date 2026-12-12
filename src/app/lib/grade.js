"use client";

// Skala grade sesuai pilihan yang tersedia di kolom grade tabel nilai:
// A, A-, B+, B, B-, C+, C, D, E
export function hitungGrade(nilai) {
  const n = Number(nilai);
  if (Number.isNaN(n)) return "E";
  if (n >= 85) return "A";
  if (n >= 80) return "A-";
  if (n >= 75) return "B+";
  if (n >= 70) return "B";
  if (n >= 65) return "B-";
  if (n >= 60) return "C+";
  if (n >= 55) return "C";
  if (n >= 40) return "D";
  return "E";
}
