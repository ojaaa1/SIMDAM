import Link from "next/link";

export default function Home() {
  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="text-center">
        <div className="mb-4">
          <i className="bi bi-mortarboard-fill text-primary" style={{ fontSize: "4rem" }}></i>
        </div>
        <h1 className="display-4 fw-bold mb-3">SIMDAM</h1>
        <p className="lead mb-5 text-muted">
          Sistem Informasi Manajemen Data Mahasiswa
        </p>
        <div className="d-grid d-md-inline-block gap-2">
          <Link
            href="/login"
            className="btn btn-primary btn-lg px-4"
          >
            <i className="bi bi-box-arrow-in-right me-2"></i>Masuk Admin
          </Link>
          <Link
            href="/dashboard"
            className="btn btn-outline-primary btn-lg px-4"
          >
            <i className="bi bi-speedometer2 me-2"></i>Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
