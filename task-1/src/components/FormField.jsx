import { useField } from "formik";

const validators = {
  required: (val) => (val ? "" : "This field is required"),
  email: (val) => (/\S+@\S+\.\S+/.test(val) ? "" : "Invalid email format"),
  phone: (val) => (/^[6-9]\d{9}$/.test(val) ? "" : "Invalid phone number"),
};

export default function FormField({
  name,
  placeholder,
  validator = "required",
  errorMessage,
  showError,
}) {
  const [field] = useField(name);

  const getError = (value) => {
    const err = validators[validator]?.(value);
    return errorMessage || err;
  };

  const error = getError(field.value);

  return (
    <div style={{ marginBottom: 20 }}>
      <input
        {...field}
        placeholder={placeholder}
        style={{
          padding: "10px",
          width: "320px",
          border: "1px solid #ccc",
          borderRadius: "6px",
        }}
      />
      {showError && error && (
        <div style={{ color: "red", fontSize: 12 }}>{error}</div>
      )}
    </div>
  );
}
