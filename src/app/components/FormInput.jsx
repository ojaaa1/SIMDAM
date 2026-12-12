"use client";

export default function FormInput({ label, name, type = "text", value, onChange, placeholder, required = false, className = "" }) {
  return (
    <div className={`mb-3 ${className}`}>
      {label && (
        <label htmlFor={name} className="form-label">
          {label}
          {required && <span className="text-danger ms-1">*</span>}
        </label>
      )}
      <input
        id={name}
        name={name}
        type={type}
        className="form-control"
        placeholder={placeholder}
        value={value || ""}
        onChange={onChange}
        required={required}
      />
    </div>
  );
}

export function FormSelect({ label, name, value, onChange, options, required = false, className = "", disabled = false }) {
  return (
    <div className={`mb-3 ${className}`}>
      {label && (
        <label htmlFor={name} className="form-label">
          {label}
          {required && <span className="text-danger ms-1">*</span>}
        </label>
      )}
      <select
        id={name}
        name={name}
        className="form-select"
        value={value || ""}
        onChange={onChange}
        required={required}
        disabled={disabled}
      >
        <option value="" disabled>
          Pilih opsi...
        </option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function FormTextarea({ label, name, value, onChange, placeholder, required = false, className = "", rows = 3 }) {
  return (
    <div className={`mb-3 ${className}`}>
      {label && (
        <label htmlFor={name} className="form-label">
          {label}
          {required && <span className="text-danger ms-1">*</span>}
        </label>
      )}
      <textarea
        id={name}
        name={name}
        className="form-control"
        placeholder={placeholder}
        value={value || ""}
        onChange={onChange}
        required={required}
        rows={rows}
      />
    </div>
  );
}