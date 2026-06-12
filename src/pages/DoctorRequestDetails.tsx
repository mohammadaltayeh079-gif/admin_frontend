import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

interface FileItem {
  fileName: string;
  filePath: string;
  fileType: string;
}

interface DoctorRequestDetails {
  requestId: number;
  fullNameAr: string;
  fullNameEn: string;
  email: string;
  phoneNumber: string;
  nationalId: string;
  specialty: string;
  studyPlace: string;
  status: string;
  createdAt: string;
  yearsOfExperience?: number;
certificates?: string;
  profileImage?: string | null;
  files: FileItem[];
}

const API_ORIGIN = "http://localhost:5179";

export default function DoctorRequestDetails() {
  const { id } = useParams();

  const [request, setRequest] =
    useState<DoctorRequestDetails | null>(null);

  const [loading, setLoading] = useState(true);

  const getFileUrl = (path?: string | null) => {
    if (!path) return "";

    if (path.startsWith("http")) {
      return path;
    }

    return `${API_ORIGIN}${path}`;
  };

  const fetchRequest = async () => {
    try {
      const response = await api.get(`/Admin/doctor-requests/${id}`);

      setRequest(response.data);
    } catch (error) {
      console.log(error);
      alert("فشل تحميل التفاصيل");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequest();
  }, []);

  if (loading) {
    return <h2>جاري التحميل...</h2>;
  }

  if (!request) {
    return <h2>الطلب غير موجود</h2>;
  }

  return (
    <div>
      <style>{`
        .details-card {
          background: white;
          padding: 30px;
          border-radius: 20px;
          box-shadow: 0 10px 25px rgba(0,0,0,.08);
          direction: rtl;
        }

        .title {
          color: #7C3AED;
          margin-bottom: 20px;
        }

        .doctor-top {
          display: flex;
          align-items: center;
          gap: 20px;
          background: #f5f3ff;
          border: 1px solid #ddd6fe;
          padding: 20px;
          border-radius: 20px;
          margin-bottom: 30px;
        }

        .doctor-image {
          width: 120px;
          height: 120px;
          border-radius: 24px;
          object-fit: cover;
          background: #ede9fe;
          border: 3px solid white;
          box-shadow: 0 8px 20px rgba(124,58,237,.18);
        }

        .doctor-placeholder {
          width: 120px;
          height: 120px;
          border-radius: 24px;
          background: #ede9fe;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 42px;
          border: 3px solid white;
        }

        .doctor-name {
          margin: 0 0 8px;
          color: #111827;
          font-size: 24px;
        }

        .doctor-specialty {
          margin: 0;
          color: #7C3AED;
          font-weight: 700;
        }

        .info {
          margin-bottom: 12px;
          color: #444;
          font-size: 18px;
        }

        .files-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill,minmax(220px,1fr));
          gap: 20px;
          margin-top: 30px;
        }

        .file-card {
          background: #f5f3ff;
          padding: 15px;
          border-radius: 16px;
        }

        .file-image {
          width: 100%;
          height: 180px;
          object-fit: cover;
          border-radius: 12px;
          margin-top: 10px;
        }
      `}</style>

      <div className="details-card">
        <h1 className="title">تفاصيل طلب الدكتور</h1>

        <div className="doctor-top">
          {request.profileImage ? (
            <img
              src={getFileUrl(request.profileImage)}
              alt={request.fullNameAr}
              className="doctor-image"
            />
          ) : (
            <div className="doctor-placeholder">👨‍⚕️</div>
          )}

          <div>
            <h2 className="doctor-name">{request.fullNameAr}</h2>
            <p className="doctor-specialty">{request.specialty}</p>
          </div>
        </div>

        <p className="info">الاسم بالعربي: {request.fullNameAr}</p>
        <p className="info">الاسم بالإنجليزي: {request.fullNameEn}</p>
        <p className="info">البريد الإلكتروني: {request.email}</p>
        <p className="info">رقم الهاتف: {request.phoneNumber}</p>
        <p className="info">الرقم الوطني: {request.nationalId}</p>
        <p className="info">التخصص: {request.specialty}</p>
        <p className="info">
  سنوات الخبرة: {request.yearsOfExperience || 0}
</p>
        {request.specialty === "الطب النفسي" && (<p className="info">مكان الدراسة: {request.studyPlace}</p>
)}
        <p className="info">الحالة: {request.status}</p>
        {request.certificates && (
  <div
    style={{
      background: "#f5f3ff",
      padding: "15px",
      borderRadius: "14px",
      marginTop: "15px",
      marginBottom: "15px",
    }}
  >
    <h3>الشهادات</h3>

    {JSON.parse(request.certificates).map(
      (certificate: string, index: number) => (
        <p key={index}>
          • {certificate}
        </p>
      )
    )}
  </div>
)}

        <p className="info">
          تاريخ التقديم: {new Date(request.createdAt).toLocaleDateString()}
        </p>

        <h2 style={{ marginTop: "35px", marginBottom: "20px" }}>
          الملفات المرفوعة
        </h2>

        <div className="files-grid">
          {request.files.map((file, index) => (
            <div className="file-card" key={index}>
              <p>{file.fileType}</p>

              {file.filePath.match(/\.(jpg|jpeg|png|webp)$/i) ? (
  <img
    src={`http://localhost:5179${file.filePath}`}
    alt={file.fileName}
    className="file-image"
    onClick={() =>
      window.open(
        `https://localhost:7214${file.filePath}`,
        "_blank",
      )
    }
    style={{
      cursor: "pointer",
    }}
  />
) : (
  <a
    href={`http://localhost:5179${file.filePath}`}
    target="_blank"
    rel="noreferrer"
    style={{
      display: "inline-block",
      marginTop: 15,
      padding: "10px 18px",
      background: "#7C3AED",
      color: "white",
      borderRadius: 12,
      textDecoration: "none",
      fontWeight: 700,
    }}
  >
    فتح الملف
  </a>
)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}