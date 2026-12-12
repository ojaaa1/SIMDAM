"use client";

import { useEffect } from "react";
import { useDataStore } from "./DataStore";

export default function ToastNotification() {
  const { notification, hideNotification } = useDataStore();

  useEffect(() => {
    if (!notification) return;
    const timer = setTimeout(() => hideNotification(notification.id), 5000);
    return () => clearTimeout(timer);
  }, [notification, hideNotification]);

  if (!notification) return null;

  const typeConfig = {
    success: { icon: "bi-check-circle-fill", class: "bg-success text-white", border: "border-success" },
    error: { icon: "bi-exclamation-triangle-fill", class: "bg-danger text-white", border: "border-danger" },
    info: { icon: "bi-info-circle-fill", class: "bg-info text-white", border: "border-info" },
    warning: { icon: "bi-exclamation-circle-fill", class: "bg-warning text-dark", border: "border-warning" },
  };

  const config = typeConfig[notification.type] || typeConfig.info;

  return (
    <div
      className={`position-fixed top-0 end-0 p-3 ${config.class} ${config.border} shadow-lg`}
      style={{ zIndex: 1050, minWidth: "300px" }}
      role="alert"
    >
      <div className="d-flex">
        <div className="btn-close btn-close-white me-2" aria-label="Close" onClick={() => hideNotification(notification.id)}></div>
        <div>
          <div className="d-flex align-items-center">
            <i className={`bi ${config.icon} me-2`}></i>
            <strong className="me-auto">{notification.title || "Informasi"}</strong>
          </div>
          <div className="small">{notification.message}</div>
        </div>
      </div>
    </div>
  );
}