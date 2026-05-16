export default function Dashboard() {
  const cards = [
    { title: "طلبات الدكاترة", number: 12 },
    { title: "طلبات المحتوى", number: 8 },
    { title: "الإشعارات", number: 25 },
    { title: "عدد الدكاترة", number: 18 },
    { title: "عدد المرضى", number: 122 },
  ];

  return (
    <div>
      <style>{`
       .dashboard-card {
  background: white;
  padding: 28px;
  border-radius: 22px;
  box-shadow: 0 8px 22px rgba(0,0,0,0.08);
  transition: 0.3s ease;
  cursor: pointer;
}

.dashboard-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 18px 35px rgba(124,58,237,0.22);
  background: linear-gradient(135deg, #9333EA, #6D28D9);
}

.dashboard-card:hover h3,
.dashboard-card:hover h1 {
  color: white !important;
}
      `}</style>

      <h1 style={{ marginBottom: "35px", color: "#222" }}>
        لوحة التحكم
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
          gap: "24px",
        }}
      >
        {cards.map((card) => (
          <div className="dashboard-card" key={card.title}>
            <h3 style={{ color: "#555", marginBottom: "18px" }}>
              {card.title}
            </h3>

            <h1 style={{ color: "#7C3AED", margin: 0 }}>
              {card.number}
            </h1>
          </div>
        ))}
      </div>
    </div>
  );
}