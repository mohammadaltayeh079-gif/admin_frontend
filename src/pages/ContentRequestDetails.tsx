import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

type AnyObject = Record<string, unknown>;

const API_HOST = "https://localhost:7214";

export default function ContentRequestDetails() {
  const { id, type } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState<AnyObject | null>(null);
  const [submission, setSubmission] = useState<AnyObject | null>(null);
  const [loading, setLoading] = useState(true);

  const getImageUrl = (path?: string) => {
  if (!path) {
    return "https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=1200&auto=format&fit=crop";
  }

  if (
    path.startsWith("file:") ||
    path.startsWith("blob:")
  ) {
    return "https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=1200&auto=format&fit=crop";
  }

  if (path.startsWith("http")) {
    return path;
  }

  // لو الصورة اسم ملف فقط
  if (!path.startsWith("/uploads")) {
    path = `/uploads/course-images/${path}`;
  }

  return `${API_HOST}${path}`;
};

  const safeArray = (value: unknown): AnyObject[] => {
    try {
      if (!value) return [];
      if (Array.isArray(value)) return value as AnyObject[];
      if (typeof value === "string") return JSON.parse(value) as AnyObject[];
      return [];
    } catch {
      return [];
    }
  };

  const text = (...values: unknown[]) => {
    const found = values.find(
      (value) => value !== undefined && value !== null && String(value).trim()
    );

    return found ? String(found) : "";
  };

  const fetchDetails = useCallback(async () => {
    try {
      const submissionResponse = await api.get(`/DoctorSubmissionRequest/${id}`);
      const submissionData = submissionResponse.data as AnyObject;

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
          (articlesResponse.data as AnyObject[]).find(
            (item) => Number(item.requestId) === Number(realRequestId)
          ) || null;
      } else if (type === "course") {
        const coursesResponse = await api.get("/DoctorCourseRequest");

        detailsData =
          (coursesResponse.data as AnyObject[]).find(
            (item) => Number(item.requestId) === Number(realRequestId)
          ) || null;
      } else if (type === "treatment_plan") {
        const plansResponse = await api.get("/DoctorTreatmentPlanRequest");

        detailsData =
          (plansResponse.data as AnyObject[]).find(
            (item) => Number(item.requestId) === Number(realRequestId)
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
  }, [id, type]);

  useEffect(() => {
  const load = async () => {
    await fetchDetails();
  };

  void load();
}, [fetchDetails]);

  const approveRequest = async () => {
    try {
      await api.put(`/DoctorSubmissionRequest/review/${id}`, {
        status: "approved",
        reviewNotes: "تمت الموافقة",
        approvedByAdminId: 1,
      });

      alert("تم قبول الطلب");
      navigate("/content-requests");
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
      navigate("/content-requests");
    } catch (error) {
      console.log(error);
      alert("فشل رفض الطلب");
    }
  };

  const renderPlanItems = (
    title: string,
    items: AnyObject[],
    showExpectedResult: boolean
  ) => {
    if (!items || items.length === 0) return null;

    return (
      <>
        <h4 className="section-subtitle">{title}</h4>

        {items.map((item, index) => (
          <div className="item-card" key={index}>
            <p className="info">
              العنوان:{" "}
              {text(
                item.videoTitle,
                item.VideoTitle,
                item.title,
                item.Title,
                item.name,
                item.Name
              )}
            </p>

            <p className="info">
              الوصف:{" "}
              {text(
                item.videoDescription,
                item.VideoDescription,
                item.description,
                item.Description,
                item.content,
                item.Content
              )}
            </p>

            {showExpectedResult && (
              <p className="info">
                النتيجة المتوقعة:{" "}
                {text(
                  item.expectedResult,
                  item.ExpectedResult,
                  item.expectedGoal,
                  item.ExpectedGoal,
                  item.expectedEffect,
                  item.ExpectedEffect
                )}
              </p>
            )}
          </div>
        ))}
      </>
    );
  };

  if (loading) return <h2>جاري التحميل...</h2>;

  const imagePath = text(
    data?.coverImage,
    data?.CoverImage,
    data?.imagePath,
    data?.ImagePath,
    data?.cover_image
  );

  const stages = safeArray(
    data?.stages || data?.Stages || data?.phasesJson || data?.PhasesJson
  );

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
          margin-bottom: 25px;
        }

        .info {
          margin-bottom: 12px;
          color: #444;
          font-size: 17px;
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

        .item-card {
          background: white;
          padding: 14px;
          border-radius: 12px;
          margin-top: 12px;
          border: 1px solid #E2E8F0;
        }

        .section-subtitle {
          color: #7C3AED;
          margin-top: 18px;
          margin-bottom: 10px;
        }

        .image {
          width: 100%;
          max-height: 320px;
          object-fit: cover;
          border-radius: 16px;
          margin-top: 20px;
          margin-bottom: 20px;
        }
      `}</style>

      <div className="details-card">
        <h1 className="title">تفاصيل طلب المحتوى</h1>

        <p className="info">نوع الطلب: {type}</p>
        <p className="info">رقم طلب المراجعة: {id}</p>
        <p className="info">
          رقم الطلب الحقيقي: {text(submission?.requestId)}
        </p>

        {!data ? (
          <p className="info">لم يتم العثور على تفاصيل هذا الطلب</p>
        ) : (
          <>
            {type === "course" ? (
              <>
                <p className="info">عنوان الدورة: {text(data.title, data.Title)}</p>
                <p className="info">الوصف: {text(data.description, data.Description)}</p>
                <p className="info">الأهداف: {text(data.goalsText, data.GoalsText)}</p>
                <p className="info">السعر: {text(data.price, data.Price)} JD</p>
                <p className="info">الحالة: {text(data.status, data.Status)}</p>

                {imagePath ? (
                  <img
                    src={getImageUrl(imagePath)}
                    alt="course"
                    className="image"
                  />
                ) : null}

                <h2 style={{ color: "#7C3AED", marginBottom: "20px" }}>
                  مراحل الدورة
                </h2>

                {stages.length === 0 ? (
                  <p className="info">لا توجد مراحل مضافة</p>
                ) : (
                  stages.map((stage, index) => {
                    const videos = safeArray(stage.videos || stage.Videos);

                    return (
                      <div className="stage-card" key={index}>
                        <h3>
                          المرحلة {text(stage.stageNumber, stage.StageNumber, index + 1)}:{" "}
                          {text(stage.stageTitle, stage.StageTitle)}
                        </h3>

                        <p className="info">
                          شرح المرحلة:{" "}
                          {text(stage.stageDescription, stage.StageDescription)}
                        </p>

                        <p className="info">
                          الفائدة: {text(stage.stageBenefit, stage.StageBenefit)}
                        </p>

                        <p className="info">
                          عدد الفيديوهات:{" "}
                          {text(stage.videosCount, stage.VideosCount, videos.length)}
                        </p>

                        {renderPlanItems("الفيديوهات", videos, false)}
                      </div>
                    );
                  })
                )}
              </>
            ) : type === "treatment_plan" ? (
              <>
                <p className="info">
                  عنوان الخطة: {text(data.title, data.Title)}
                </p>

                <p className="info">
                  الوصف: {text(data.description, data.Description)}
                </p>

                <p className="info">
                  الأهداف:{" "}
                  {text(data.goalsText, data.GoalsText, data.goalsJson, data.GoalsJson)}
                </p>

                <p className="info">
                  السعر: {text(data.price, data.Price)} JD
                </p>

                <p className="info">
                  الحالة: {text(data.status, data.Status)}
                </p>

                {imagePath ? (
                  <img src={getImageUrl(imagePath)} alt="plan" className="image" />
                ) : null}

                <h2 style={{ color: "#7C3AED", marginBottom: "20px" }}>
                  مراحل الخطة العلاجية
                </h2>

                {stages.length === 0 ? (
                  <p className="info">لا توجد مراحل مضافة</p>
                ) : (
                  stages.map((stage, index) => {
                    const individualSessions = safeArray(
                      stage.individualSessions ||
                        stage.IndividualSessions ||
                        stage.sessions ||
                        stage.Sessions
                    );

                    const groupSessions = safeArray(
                      stage.groupSessions || stage.GroupSessions
                    );

                    const videos = safeArray(stage.videos || stage.Videos);

                    const activities = safeArray(
                      stage.activities ||
                        stage.Activities ||
                        stage.exercises ||
                        stage.Exercises
                    );

                    return (
                      <div className="stage-card" key={index}>
                        <h3 style={{ marginBottom: "12px", color: "#0F172A" }}>
                          المرحلة {text(stage.stageNumber, stage.StageNumber, index + 1)}:{" "}
                          {text(
                            stage.stageTitle,
                            stage.StageTitle,
                            stage.title,
                            stage.Title
                          )}
                        </h3>

                        <p className="info">
                          وصف المرحلة:{" "}
                          {text(
                            stage.description,
                            stage.Description,
                            stage.stageDescription,
                            stage.expectedGoal
                          )}
                        </p>

                        <p className="info">
                          جلسات فردية: {individualSessions.length}
                        </p>

                        <p className="info">
                          جلسات جماعية: {groupSessions.length}
                        </p>

                        <p className="info">فيديوهات: {videos.length}</p>

                        <p className="info">أنشطة: {activities.length}</p>

                        {renderPlanItems("الجلسات الفردية", individualSessions, true)}
                        {renderPlanItems("الجلسات الجماعية", groupSessions, true)}
                        {renderPlanItems("الفيديوهات", videos, false)}
                        {renderPlanItems("الأنشطة", activities, false)}
                      </div>
                    );
                  })
                )}
              </>
            ) : (
              <>
                <p className="info">العنوان: {text(data.title, data.Title)}</p>
                <p className="info">الدكتور: {text(data.doctorName, data.DoctorName)}</p>
                <p className="info">الحالة: {text(data.status, data.Status)}</p>

                {data.shortIntro ? (
                  <p className="info">المقدمة: {text(data.shortIntro)}</p>
                ) : null}

                {data.description ? (
                  <p className="info">الوصف: {text(data.description)}</p>
                ) : null}

                {data.content ? (
                  <p className="info">المحتوى: {text(data.content)}</p>
                ) : null}

                {imagePath ? (
                  <img
                    src={getImageUrl(imagePath)}
                    alt="content"
                    className="image"
                  />
                ) : null}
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