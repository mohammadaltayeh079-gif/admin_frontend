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
  files: FileItem[];
}

export default function DoctorRequestDetails() {
  const { id } = useParams();

  const [request, setRequest] =
    useState<DoctorRequestDetails | null>(null);

  const [loading, setLoading] = useState(true);

  const fetchRequest = async () => {
    try {
      const response = await api.get(
        `/Admin/doctor-requests/${id}`
      );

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
        }

        .title {
          color: #7C3AED;
          margin-bottom: 20px;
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

        <p className="info">الاسم بالعربي: {request.fullNameAr}</p>
        <p className="info">الاسم بالإنجليزي: {request.fullNameEn}</p>
        <p className="info">البريد الإلكتروني: {request.email}</p>
        <p className="info">رقم الهاتف: {request.phoneNumber}</p>
        <p className="info">الرقم الوطني: {request.nationalId}</p>
        <p className="info">التخصص: {request.specialty}</p>
        <p className="info">مكان الدراسة: {request.studyPlace}</p>
        <p className="info">الحالة: {request.status}</p>

        <p className="info">
          تاريخ التقديم:{" "}
          {new Date(request.createdAt).toLocaleDateString()}
        </p>

        <h2 style={{ marginTop: "35px", marginBottom: "20px" }}>
          الملفات المرفوعة
        </h2>

        <div className="files-grid">
          {request.files.map((file, index) => (
            <div className="file-card" key={index}>
              <p>{file.fileType}</p>

              <img
                src={`https://localhost:7214${file.filePath}`}
                alt={file.fileName}
                className="file-image"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}