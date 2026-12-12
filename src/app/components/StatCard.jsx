"use client";

export default function StatCard({ title, value, icon, variant = "navy", trend, trendLabel }) {
  const trendDirection = trend > 0 ? "up" : trend < 0 ? "down" : "neutral";
  const trendText = trend !== undefined && trend !== 0 && trendLabel ? (
    <span className={`stat-trend ${trendDirection}`}>
      {trend > 0 ? "↑" : trend < 0 ? "↓" : "→"} {Math.abs(trend)}% {trendLabel}
    </span>
  ) : null;

  return (
    <div className={`stat-card ${variant} h-100`}>
      <div>
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div>
            <div className="stat-label">{title}</div>
            <div className="stat-value">{value}</div>
            {trendText}
          </div>
          <div className="stat-icon">
            <i className={`bi ${icon}`}></i>
          </div>
        </div>
      </div>
    </div>
  );
}