import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {
  type DashboardStats = {
  doctorsCount: number;

  pendingDoctorRequestsCount: number;
  approvedDoctorRequestsCount: number;
  rejectedDoctorRequestsCount: number;

  pendingArticlesCount: number;
  approvedArticlesCount: number;
  rejectedArticlesCount: number;

  pendingCoursesCount: number;
  approvedCoursesCount: number;
  rejectedCoursesCount: number;

  pendingTreatmentPlansCount: number;
  approvedTreatmentPlansCount: number;
  rejectedTreatmentPlansCount: number;

  rejectedItems: {
    id: number;
    type: string;
    title: string;
    reason: string;
    rejectedAt: string | null;
  }[];
};

const [stats, setStats] = useState<DashboardStats | null>(null);

  const loadStats = async () => {
    try {
      const response = await api.get("/Admin/dashboard-stats");
      setStats(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
  const fetchStats = async () => {
    await loadStats();
  };

  fetchStats();
}, []);

  const cards = [
  {
    title: "عدد الدكاترة",
    number: stats?.doctorsCount || 0,
  },

  {
    title: "طلبات الدكاترة المعلقة",
    number: stats?.pendingDoctorRequestsCount || 0,
  },

  {
    title: "طلبات الدكاترة المقبولة",
    number: stats?.approvedDoctorRequestsCount || 0,
  },

  {
    title: "طلبات الدكاترة المرفوضة",
    number: stats?.rejectedDoctorRequestsCount || 0,
  },

  {
    title: "المقالات المعلقة",
    number: stats?.pendingArticlesCount || 0,
  },

  {
    title: "المقالات المنشورة",
    number: stats?.approvedArticlesCount || 0,
  },

  {
    title: "المقالات المرفوضة",
    number: stats?.rejectedArticlesCount || 0,
  },

  {
    title: "الكورسات المعلقة",
    number: stats?.pendingCoursesCount || 0,
  },

  {
    title: "الكورسات المنشورة",
    number: stats?.approvedCoursesCount || 0,
  },

  {
    title: "الكورسات المرفوضة",
    number: stats?.rejectedCoursesCount || 0,
  },

  {
    title: "الخطط المعلقة",
    number: stats?.pendingTreatmentPlansCount || 0,
  },

  {
    title: "الخطط المنشورة",
    number: stats?.approvedTreatmentPlansCount || 0,
  },

  {
    title: "الخطط المرفوضة",
    number: stats?.rejectedTreatmentPlansCount || 0,
  },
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

        .rejected-card {
          background: white;
          padding: 20px;
          border-radius: 18px;
          margin-bottom: 14px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.06);
          border-right: 6px solid #EF4444;
        }
      `}</style>

      <h1
        style={{
          marginBottom: "35px",
          color: "#222",
        }}
      >
        لوحة التحكم
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(230px, 1fr))",
          gap: "24px",
          marginBottom: "45px",
        }}
      >
        {cards.map((card) => (
          <div
            className="dashboard-card"
            key={card.title}
          >
            <h3
              style={{
                color: "#555",
                marginBottom: "18px",
              }}
            >
              {card.title}
            </h3>

            <h1
              style={{
                color: "#7C3AED",
                margin: 0,
              }}
            >
              {card.number}
            </h1>
          </div>
        ))}
      </div>

      <div>
        <h2
          style={{
            marginBottom: "20px",
            color: "#222",
          }}
        >
          آخر الطلبات المرفوضة
        </h2>

        {stats?.rejectedItems?.length === 0 ? (
          <p>لا توجد طلبات مرفوضة</p>
        ) : (
          stats?.rejectedItems?.map(
            (item) => (
              <div
                className="rejected-card"
                key={`${item.type}-${item.id}`}
              >
                <h3
                  style={{
                    marginBottom: "10px",
                    color: "#111",
                  }}
                >
                  {item.title}
                </h3>

                <p>
                  <strong>النوع:</strong>{" "}
                  {
  item.type === "course"
    ? "دورة"
    : item.type === "article"
    ? "مقال"
    : item.type === "treatment_plan"
    ? "خطة علاجية"
    : item.type === "doctor"
    ? "طلب دكتور"
    : item.type
}
                </p>

                <p>
                  <strong>سبب الرفض:</strong>{" "}
                  {item.reason || "لا يوجد"}
                </p>

                <p>
                  <strong>التاريخ:</strong>{" "}
                  {item.rejectedAt? new Date(item.rejectedAt).toLocaleString("ar-EG"): "-"}
                </p>
              </div>
            )
          )
        )}
      </div>
    </div>
  );
}