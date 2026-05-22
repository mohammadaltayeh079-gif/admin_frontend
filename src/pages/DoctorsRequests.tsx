import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

interface DoctorRequest {
  requestId: number;
  fullNameAr: string;
  fullNameEn: string;
  email: string;
  specialtyName: string;
  status: string;
}

export default function DoctorsRequests() {
  const [requests, setRequests] = useState<DoctorRequest[]>([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const fetchRequests = async () => {
    try {
      const response = await api.get("/Admin/doctor-requests/pending");
      setRequests(response.data);
    } catch (error) {
      console.log(error);
      alert("فشل تحميل الطلبات");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const approveRequest = async (id: number) => {
    try {
      await api.post(`/Admin/doctor-requests/${id}/approve`);

      setRequests((prev) =>
        prev.filter((request) => request.requestId !== id)
      );

      alert("تم قبول الطلب بنجاح");
    } catch (error: any) {
  console.log("APPROVE ERROR FULL:", error);
  console.log("APPROVE ERROR RESPONSE:", error.response?.data);

  alert(
    error.response?.data?.message ||
      error.response?.data?.inner ||
      error.response?.data ||
      "فشل قبول الطلب"
  );
}
  };

  const rejectRequest = async (id: number) => {
    const reason = prompt("اكتب سبب الرفض");

    if (!reason) return;

    try {
      await api.post(
        `/Admin/doctor-requests/${id}/reject?reason=${encodeURIComponent(
          reason
        )}`
      );

      setRequests((prev) =>
        prev.filter((request) => request.requestId !== id)
      );

      alert("تم رفض الطلب بنجاح");
    } catch (error) {
      console.log(error);
      alert("فشل رفض الطلب");
    }
  };

  if (loading) {
    return <h2>جاري التحميل...</h2>;
  }

  return (
    <div>
      <style>{`
        .requests-grid {
          display: grid;
          gap: 20px;
        }

        .request-card {
          background: white;
          padding: 24px;
          border-radius: 20px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          transition: 0.3s;
          cursor: pointer;
        }

        .request-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 18px 35px rgba(124,58,237,.18);
        }

        .request-title {
          color: #7C3AED;
          margin-bottom: 15px;
        }

        .request-info {
          color: #444;
          margin-bottom: 8px;
        }

        .buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 18px;
        }

        .details-btn {
          background: #14b8a6;
          color: white;
          border: none;
          padding: 10px 18px;
          border-radius: 10px;
          cursor: pointer;
          font-weight: bold;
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
      `}</style>

      <h1 style={{ marginBottom: "30px" }}>
        طلبات تسجيل الدكاترة
      </h1>

      <div className="requests-grid">
        {requests.map((request) => (
          <div
            className="request-card"
            key={request.requestId}
            onClick={() =>
              navigate(`/doctor-requests/${request.requestId}`)
            }
          >
           <h2 className="request-title">{request.fullNameAr || request.fullNameEn}</h2>

            <p className="request-info">
              البريد الإلكتروني: {request.email}
            </p>

            <p className="request-info"> التخصص: {request.specialtyName}</p>

            <p className="request-info">الحالة: {request.status}</p>

            <div className="buttons">
              <button
                className="details-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/doctor-requests/${request.requestId}`);
                }}
              >
                عرض التفاصيل
              </button>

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
    </div>
  );
}