"use client";

export default function DataTable({ columns, data, onRowAction, rowKey = "id", showView = false }) {
  const handleRowAction = (action, row) => {
    if (action === "delete") {
      if (window.confirm(`Yakin ingin menghapus data ini?`)) {
        onRowAction("delete", row);
      }
    } else {
      onRowAction(action, row);
    }
  };

  return (
    <div className="card card-simdam border-0 shadow-sm">
      <div className="table-responsive">
        <table className="table table-hover table-simdam mb-0 align-middle">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key} scope="col">
                  {col.label}
                </th>
              ))}
              <th scope="col" className="text-end">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row[rowKey]}>
                {columns.map((col) => (
                  <td key={col.key}>
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
                <td className="text-end">
                  {onRowAction && (
                    <div className="d-inline-flex gap-1">
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => handleRowAction("edit", row)}
                      >
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleRowAction("delete", row)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} className="text-center text-muted py-4">
                  Tidak ada data tersedia.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}