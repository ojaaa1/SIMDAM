"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { DataStoreProvider } from "./DataStore";
import ToastNotification from "./ToastNotification";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function AdminLayout({ children }) {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 991.98) {
        setSidebarOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    async function loadUser() {
      const { getUserClient } = await import("@/lib/supabase/auth");
      const user = await getUserClient();
      if (user) setUserEmail(user.email);
    }
    loadUser();
  }, []);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const toggleCollapse = () => setSidebarCollapsed(!sidebarCollapsed);

  return (
    <DataStoreProvider>
      <div className="d-flex position-relative overflow-hidden">
        {/* Top Header */}
        <header className="simdam-header">
          <button
            className="btn btn-link text-dark p-2 me-2 d-lg-none"
            onClick={toggleSidebar}
            aria-label="Toggle Sidebar"
          >
            <i className="bi bi-list fs-4"></i>
          </button>
          <Link href="/dashboard" className="navbar-brand fw-bold d-flex align-items-center gap-2 text-decoration-none text-dark">
            <i className="bi bi-mortarboard-fill text-primary fs-4"></i>
            <span>SIMDAM</span>
          </Link>
          <div className="d-flex align-items-center">
            <button className="btn btn-outline-primary me-3 d-none d-lg-block" onClick={toggleCollapse}>
              {sidebarCollapsed ? (
                <i className="bi bi-chevron-right"></i>
              ) : (
                <i className="bi bi-chevron-left"></i>
              )}
            </button>
            <div className="dropdown text-end">
              <button className="btn btn-link text-dark p-0 dropdown-toggle" data-bs-toggle="dropdown">
                <i className="bi bi-person-circle fs-4"></i>
              </button>
              <ul className="dropdown-menu dropdown-menu-end p-2 shadow">
                <li><h6 className="dropdown-header fw-bold text-dark">{userEmail || "Pengguna"}</h6></li>
                <li><hr className="dropdown-divider" /></li>
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => {
                      router.push("/logout");
                    }}
                  >
                    Keluar
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </header>

        {/* Sidebar */}
        <aside
          className={`simdam-sidebar ${sidebarOpen ? "show" : ""} ${sidebarCollapsed ? "collapsed" : ""}`}
        >
          <Sidebar collapsed={sidebarCollapsed} />
        </aside>

        {/* Main Content */}
        <main
          className={`simdam-main-content ${sidebarCollapsed ? "expanded" : ""} p-4`}
          style={{ marginLeft: sidebarCollapsed ? "80px" : "260px" }}
        >
          {children}
        </main>

        {/* Mobile Backdrop */}
        {sidebarOpen && (
          <div
            className="position-fixed top-0 start-0 vw-100 vh-100 bg-black bg-opacity-50"
            onClick={toggleSidebar}
            style={{ zIndex: 999 }}
          />
        )}

        {/* Toast Notification */}
        <ToastNotification />
      </div>
    </DataStoreProvider>
  );
}