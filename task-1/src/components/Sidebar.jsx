export default function Sidebar({ activeSections }) {
  const sections = ["A", "B", "C", "D"];

  return (
    <div
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        height: "100vh",
        width: "160px",
        background: "#111",
        color: "#fff",
        padding: "20px",
      }}
    >
      {sections.map((sec) => (
        <div
          key={sec}
          style={{
            margin: "20px 0",
            padding: "8px",
            background: activeSections.includes(sec) ? "green" : "transparent",
          }}
        >
          Section {sec}
        </div>
      ))}
    </div>
  );
}
