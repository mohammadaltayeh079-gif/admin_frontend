import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

interface SubmissionRequest {
  requestId: number;
  doctorId: number;
  requestType: string;
  status: string;
  submittedAt: string;
  reviewNotes: string;
}

export default function ContentRequests() {
  const [requests, setRequests] = useState<SubmissionRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState("all");

  const navigate = useNavigate();

  const fetchRequests = async () => {
    try {
      const response = await api.get("/DoctorSubmissionRequest");
      setRequests(response.data);
    } catch (error) {
      console.log(error);
      alert("فشل تحميل طلبات المحتوى");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const approveRequest = async (id: number) => {
    try {
      await api.put(`/DoctorSubmissionRequest/review/${id}`, {
        status: "approved",
        reviewNotes: "تمت الموافقة",
        approvedByAdminId: 1,
      });

      setRequests((prev) => prev.filter((r) => r.requestId !== id));
      alert("تم قبول الطلب");
    } catch (error) {
      console.log(error);
      alert("فشل قبول الطلب");
    }
  };

  const rejectRequest = async (id: number) => {
    const reason = prompt("اكتب سبب الرفض");
    if (!reason) return;

    try {
      await api.put(`/DoctorSubmissionRequest/review/${id}`, {
        status: "rejected",
        reviewNotes: reason,
        approvedByAdminId: 1,
      });

      setRequests((prev) => prev.filter((r) => r.requestId !== id));
      alert("تم رفض الطلب");
    } catch (error) {
      console.log(error);
      alert("فشل رفض الطلب");
    }
  };

  const pendingRequests = requests.filter(
  (request) =>
    request.status?.toLowerCase() === "pending"
);

const filteredRequests =
selectedType === "all"
    ? pendingRequests
    : pendingRequests.filter(
        (request) => request.requestType === selectedType
      );

  if (loading) return <h2>جاري التحميل...</h2>;

  return (
    <div>
      <style>{`
        .tabs {
          display: flex;
          gap: 12px;
          margin-bottom: 24px;
          flex-wrap: wrap;
        }

        .tab-btn {
          border: none;
          padding: 12px 18px;
          border-radius: 12px;
          background: white;
          cursor: pointer;
          font-weight: bold;
          transition: 0.3s;
          color: #555;
          box-shadow: 0 8px 20px rgba(0,0,0,0.05);
        }

        .tab-btn.active {
          background: #7C3AED;
          color: white;
        }

        .tab-btn:hover {
          transform: translateY(-2px);
        }

        .requests-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
        }

        .content-card {
          background: white;
          padding: 24px;
          border-radius: 20px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          cursor: pointer;
          transition: 0.3s;
        }

        .content-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 18px 35px rgba(124,58,237,.18);
        }

        .content-title {
          color: #7C3AED;
          margin-bottom: 14px;
        }

        .content-info {
          color: #555;
          margin-bottom: 8px;
        }

        .buttons {
          display: flex;
          gap: 12px;
          margin-top: 18px;
        }

        .approve-btn {
          background: #7C3AED;
          color: white;
          border: none;
          padding: 10px 18px;
          border-radius: 10px;
          cursor: pointer;
          font-weight: bold;
        }

        .reject-btn {
          background: #ef4444;
          color: white;
          border: none;
          padding: 10px 18px;
          border-radius: 10px;
          cursor: pointer;
          font-weight: bold;
        }

        .empty {
          background: white;
          padding: 24px;
          border-radius: 20px;
          color: #777;
        }
      `}</style>

      <h1 style={{ marginBottom: "30px" }}>طلبات المحتوى</h1>

      <div className="tabs">
        <button
          className={`tab-btn ${selectedType === "all" ? "active" : ""}`}
          onClick={() => setSelectedType("all")}
        >
          الكل
        </button>

        <button
          className={`tab-btn ${selectedType === "course" ? "active" : ""}`}
          onClick={() => setSelectedType("course")}
        >
          الكورسات
        </button>

        <button
          className={`tab-btn ${selectedType === "article" ? "active" : ""}`}
          onClick={() => setSelectedType("article")}
        >
          المقالات
        </button>

        <button
          className={`tab-btn ${
            selectedType === "treatment_plan" ? "active" : ""
          }`}
          onClick={() => setSelectedType("treatment_plan")}
        >
          الخطط العلاجية
        </button>
      </div>

      {filteredRequests.length === 0 ? (
        <div className="empty">لا توجد طلبات في هذا القسم</div>
      ) : (
        <div className="requests-grid">
          {filteredRequests.map((request) => (
            <div
              className="content-card"
              key={request.requestId}
              onClick={() =>
                navigate(
                  `/content-requests/${request.requestId}/${request.requestType}`
                )
              }
            >
              <h2 className="content-title">طلب رقم {request.requestId}</h2>

              <p className="content-info">
                نوع المحتوى: {request.requestType}
              </p>

              <p className="content-info">رقم الدكتور: {request.doctorId}</p>

              <p className="content-info">الحالة: {request.status}</p>

              <p className="content-info">
                تاريخ الإرسال:{" "}
                {new Date(request.submittedAt).toLocaleDateString()}
              </p>

              <div className="buttons">
                <button
                  className="approve-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    approveRequest(request.requestId);
                  }}
                >
                  قبول
                </button>

                <button
                  className="reject-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    rejectRequest(request.requestId);
                  }}
                >
                  رفض
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}