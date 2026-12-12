"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar({ collapsed }) {
  const pathname = usePathname();

  const menuItems = [
    { name: "Dashboard", icon: "bi-speedometer2", href: "/dashboard" },
    { name: "Mahasiswa", icon: "bi-people", href: "/mahasiswa" },
    { name: "Jurusan", icon: "bi-building", href: "/jurusan" },
    { name: "Mata Kuliah", icon: "bi-book", href: "/mata-kuliah" },
    { name: "Nilai", icon: "bi-card-list", href: "/nilai" },
    { name: "Kelas", icon: "bi-layout-grid", href: "/kelas" },
    { name: "Pengguna", icon: "bi-person-badge", href: "/pengguna" },
    { name: "Laporan", icon: "bi-file-earmark-bar-graph", href: "/laporan" },
  ];

  return (
    <nav className="nav flex-column p-3">
      {menuItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.name}
            href={item.href}
            className={`nav-link-simdam ${isActive ? "active" : ""} d-flex align-items-center gap-2 text-decoration-none`}
          >
            <i className={`bi ${item.icon}`}></i>
            {!collapsed && <span>{item.name}</span>}
          </Link>
        );
      })}
    </nav>
  );
}