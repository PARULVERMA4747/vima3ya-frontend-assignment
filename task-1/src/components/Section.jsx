export default function Section({ id, title, innerRef, children }) {
  return (
    <div
      id={id}
      ref={innerRef}
      style={{
        minHeight: "100vh",
        padding: "40px",
        borderBottom: "1px solid #ddd",
      }}
    >
      <h2>{title}</h2>
      {children}
    </div>
  );
}
