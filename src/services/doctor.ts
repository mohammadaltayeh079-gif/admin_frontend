import API_BASE_URL from "../constants/api";

export const getDoctorCourseRequests = async (doctorId: number) => {
  const response = await fetch(
    `${API_BASE_URL}/DoctorCourseRequest/doctor/${doctorId}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch doctor course requests");
  }

  return await response.json();
};

export const getCourseVideos = async (courseRequestId: number) => {
  const response = await fetch(
    `${API_BASE_URL}/CourseVideo/${courseRequestId}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch course videos");
  }

  return await response.json();
};

export const uploadCourseVideo = async (payload: {
  courseRequestId: number;
  stageId: number;
  videoTitle: string;
  videoDescription?: string;
  videoOrder: number;
  videoUri: string;
}) => {
  const formData = new FormData();

  formData.append("courseRequestId", String(payload.courseRequestId));
  formData.append("stageId", String(payload.stageId));
  formData.append("videoTitle", payload.videoTitle);
  formData.append("videoDescription", payload.videoDescription || "");
  formData.append("videoOrder", String(payload.videoOrder));

  formData.append("videoFile", {
    uri: payload.videoUri,
    name: "course-video.mp4",
    type: "video/mp4",
  } as any);

  const response = await fetch(`${API_BASE_URL}/CourseVideo/upload`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.log("UPLOAD VIDEO ERROR:", errorText);
    throw new Error("Failed to upload course video");
  }

  return await response.json();
};

