import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { FaHome, FaUserMd, FaFileAlt, FaBell, FaSignOutAlt } from "react-icons/fa";

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const links = [
    { title: "الرئيسية", path: "/dashboard", icon: <FaHome /> },
    { title: "طلبات الدكاترة", path: "/doctor-requests", icon: <FaUserMd /> },
    { title: "طلبات المحتوى", path: "/content-requests", icon: <FaFileAlt /> },
    { title: "الإشعارات", path: "/notifications", icon: <FaBell /> },
  ];

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f5f7fb" }}>
      <aside
        style={{
          width: "250px",
          background: "#7C3AED",
          color: "white",
          padding: "30px 22px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <h2 style={{ marginBottom: "45px" }}>AHKI Admin</h2>

        <div style={{ flex: 1 }}>
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "15px",
                marginBottom: "14px",
                borderRadius: "12px",
                textDecoration: "none",
                color: "white",
                fontWeight: "bold",
                background:
                  location.pathname === link.path
                    ? "rgba(255,255,255,0.22)"
                    : "transparent",
              }}
            >
              {link.icon}
              {link.title}
            </Link>
          ))}
        </div>

        <button
          onClick={handleLogout}
          style={{
            width: "100%",
            padding: "14px",
            border: "none",
            borderRadius: "12px",
            background: "rgba(255,255,255,0.18)",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            fontSize: "15px",
          }}
        >
          <FaSignOutAlt />
          تسجيل الخروج
        </button>
      </aside>

      <main style={{ flex: 1, padding: "45px" }}>
        <Outlet />
      </main>
    </div>
  );
}