import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

type AnyObject = Record<string, any>;

export default function ContentRequestDetails() {
  const { id, type } = useParams();

  const [data, setData] = useState<AnyObject | null>(null);
  const [submission, setSubmission] = useState<AnyObject | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchDetails = async () => {
    try {
      const submissionResponse = await api.get(`/DoctorSubmissionRequest/${id}`);
      const submissionData = submissionResponse.data;
      setSubmission(submissionData);

      const realRequestId =
        submissionData.relatedRequestId ||
        submissionData.contentRequestId ||
        submissionData.requestReferenceId ||
        submissionData.requestId;

      let detailsData: AnyObject | null = null;

      if (type === "article") {
        const articlesResponse = await api.get("/DoctorArticleRequest");
        detailsData =
          articlesResponse.data.find(
            (item: AnyObject) => Number(item.requestId) === Number(realRequestId)
          ) || null;
      } else if (type === "course") {
        const coursesResponse = await api.get("/DoctorCourseRequest");
        detailsData =
          coursesResponse.data.find(
            (item: AnyObject) => Number(item.requestId) === Number(realRequestId)
          ) || null;
      } else if (type === "treatment_plan") {
        const plansResponse = await api.get("/DoctorTreatmentPlanRequest");
        detailsData =
          plansResponse.data.find(
            (item: AnyObject) => Number(item.requestId) === Number(realRequestId)
          ) || null;
      } else {
        alert("نوع الطلب غير معروف");
      }

      setData(detailsData);
    } catch (error) {
      console.log(error);
      alert("فشل تحميل التفاصيل");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, []);

  const approveRequest = async () => {
    try {
      await api.put(`/DoctorSubmissionRequest/review/${id}`, {
        status: "approved",
        reviewNotes: "تمت الموافقة",
        approvedByAdminId: 1,
      });

      alert("تم قبول الطلب");
      fetchDetails();
    } catch (error) {
      console.log(error);
      alert("فشل قبول الطلب");
    }
  };

  const rejectRequest = async () => {
    const reason = prompt("اكتب سبب الرفض");
    if (!reason) return;

    try {
      await api.put(`/DoctorSubmissionRequest/review/${id}`, {
        status: "rejected",
        reviewNotes: reason,
        approvedByAdminId: 1,
      });

      alert("تم رفض الطلب");
      fetchDetails();
    } catch (error) {
      console.log(error);
      alert("فشل رفض الطلب");
    }
  };

  if (loading) return <h2>جاري التحميل...</h2>;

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
          margin-bottom: 25px;
        }

        .info {
          margin-bottom: 15px;
          color: #444;
          font-size: 18px;
          line-height: 1.8;
        }

        .buttons {
          display: flex;
          gap: 12px;
          margin-top: 25px;
        }

        .approve-btn {
          background: #7C3AED;
          color: white;
          border: none;
          padding: 12px 22px;
          border-radius: 12px;
          cursor: pointer;
          font-weight: bold;
        }

        .reject-btn {
          background: #ef4444;
          color: white;
          border: none;
          padding: 12px 22px;
          border-radius: 12px;
          cursor: pointer;
          font-weight: bold;
        }

        .stage-card {
          background: #F8FAFC;
          padding: 20px;
          border-radius: 16px;
          margin-bottom: 20px;
          border: 1px solid #E2E8F0;
        }

        .video-card {
          background: white;
          padding: 14px;
          border-radius: 12px;
          margin-top: 12px;
        }
      `}</style>

      <div className="details-card">
        <h1 className="title">تفاصيل طلب المحتوى</h1>

        <p className="info">نوع الطلب: {type}</p>
        <p className="info">رقم طلب المراجعة: {id}</p>
        <p className="info">
          رقم الطلب الحقيقي: {String(submission?.requestId ?? "")}
        </p>

        {!data ? (
          <p className="info">لم يتم العثور على تفاصيل هذا الطلب</p>
        ) : (
          <>
            {type === "course" ? (
              <>
                <p className="info">عنوان الدورة: {String(data.title ?? "")}</p>
                <p className="info">الوصف: {String(data.description ?? "")}</p>
                <p className="info">الأهداف: {String(data.goalsText ?? "")}</p>
                <p className="info">السعر: {String(data.price ?? "")} JD</p>
                <p className="info">الحالة: {String(data.status ?? "")}</p>

                {data.imagePath && (
                  <img
                    src={String(data.imagePath)}
                    alt="course"
                    style={{
                      width: "100%",
                      maxHeight: "320px",
                      objectFit: "cover",
                      borderRadius: "16px",
                      marginTop: "20px",
                    }}
                  />
                )}

                <div style={{ marginTop: "30px" }}>
                  <h2 style={{ color: "#7C3AED", marginBottom: "20px" }}>
                    مراحل الدورة
                  </h2>

                  {(data.stages || []).map((stage: AnyObject, index: number) => (
                    <div className="stage-card" key={index}>
                      <h3 style={{ marginBottom: "12px", color: "#0F172A" }}>
                        المرحلة {stage.stageNumber}:{" "}
                        {String(stage.stageTitle ?? "")}
                      </h3>

                      <p className="info">
                        شرح المرحلة: {String(stage.stageDescription ?? "")}
                      </p>

                      <p className="info">
                        الفائدة: {String(stage.stageBenefit ?? "")}
                      </p>

                      <p className="info">
                        عدد الفيديوهات: {String(stage.videosCount ?? "")}
                      </p>

                      <h4 style={{ color: "#7C3AED", marginTop: "18px" }}>
                        الفيديوهات
                      </h4>

                      {(stage.videos || []).map(
                        (video: AnyObject, videoIndex: number) => (
                          <div className="video-card" key={videoIndex}>
                            <p className="info">
                              الفيديو {video.videoNumber}:{" "}
                              {String(video.videoTitle ?? "")}
                            </p>

                            <p className="info">
                              وصف الفيديو:{" "}
                              {String(video.videoDescription ?? "")}
                            </p>

                            {video.videoPlan && (
                              <p className="info">
                                خطة الفيديو: {String(video.videoPlan)}
                              </p>
                            )}
                          </div>
                        )
                      )}
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                <p className="info">العنوان: {String(data.title ?? "")}</p>
                <p className="info">الدكتور: {String(data.doctorName ?? "")}</p>
                <p className="info">الحالة: {String(data.status ?? "")}</p>

                {data.shortIntro && (
                  <p className="info">المقدمة: {String(data.shortIntro)}</p>
                )}

                {data.description && (
                  <p className="info">الوصف: {String(data.description)}</p>
                )}

                {data.content && (
                  <p className="info">المحتوى: {String(data.content)}</p>
                )}

                {data.imagePath && (
                  <img
                    src={`https://localhost:7214/${String(
                      data.imagePath
                    ).replace(/^\/+/, "")}`}
                    alt="content"
                    style={{
                      width: "100%",
                      maxHeight: "320px",
                      objectFit: "cover",
                      borderRadius: "16px",
                      marginTop: "20px",
                    }}
                  />
                )}
              </>
            )}

            <div className="buttons">
              <button className="approve-btn" onClick={approveRequest}>
                قبول
              </button>

              <button className="reject-btn" onClick={rejectRequest}>
                رفض
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}