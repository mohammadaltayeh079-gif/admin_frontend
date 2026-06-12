import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaShieldAlt,
  FaHeart,
  FaBolt,
  
} from "react-icons/fa";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async () => {
  if (!email || !password) {
    alert("الرجاء إدخال البريد الإلكتروني وكلمة المرور");
    return;
  }
  setErrorMessage("");

  try {
  const response = await api.post("/Admin/login", {
    email,
    password,
  });

  localStorage.setItem("adminToken", response.data.token);

  navigate("/dashboard");
} catch (error: any) {
  console.log("LOGIN ERROR:", error);
  console.log("LOGIN RESPONSE:", error?.response?.data);
  console.log("LOGIN STATUS:", error?.response?.status);

  setErrorMessage("البريد الإلكتروني أو كلمة المرور غير صحيحة");
}
};


  return (
    <div className="login-page" dir="rtl">
      <style>{`
        * { box-sizing: border-box; }

        .login-page {
          min-height: 100vh;
          overflow: hidden;
          position: relative;
          font-family: "Segoe UI", sans-serif;
          background:
            radial-gradient(circle at top left, rgba(255,255,255,.18), transparent 25%),
            radial-gradient(circle at bottom right, rgba(255,255,255,.12), transparent 20%),
            linear-gradient(135deg, #c084fc 0%, #8b5cf6 45%, #5b21b6 100%);
          display: flex;
          justify-content: center;
          align-items: center;
          color: white;
        }

        .heart-frame {
        position: absolute;
        width: 1100px;
        height: 750px;
          top: -10px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 1;
        }

        .heart-frame path {
          fill: none;
          stroke: rgba(255,255,255,.9);
          stroke-width: 7;
          stroke-linecap: round;
          filter: drop-shadow(0 0 18px rgba(255,255,255,.9));
          stroke-dasharray: 1700;
          stroke-dashoffset: 1700;
          animation: drawHeart 2.5s ease forwards;
        }

        @keyframes drawHeart {
          to { stroke-dashoffset: 0; }
        }

        .character {
          position: absolute;
          width: 230px;
          height: 320px;
          bottom: 145px;
          z-index: 3;
          animation: dropIn 1.2s ease forwards;
        }

        .character.left { left: 55px; }
        .character.right { right: 55px; }

        @keyframes dropIn {
          from {
            transform: translateY(-120vh);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .person {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .head {
          width: 82px;
          height: 82px;
          border-radius: 50%;
          background: #e9b8ff;
          border: 6px solid #2e1065;
          position: absolute;
          top: 15px;
          left: 74px;
        }

        .body {
          width: 150px;
          height: 155px;
          background: linear-gradient(135deg, #d8b4fe, #7e22ce);
          border: 6px solid #2e1065;
          border-radius: 65px 65px 35px 35px;
          position: absolute;
          top: 100px;
          left: 40px;
        }

        .character.right .body::after {
          content: "+";
          position: absolute;
          right: 22px;
          bottom: 17px;
          font-size: 34px;
          font-weight: bold;
          color: #2e1065;
        }

        .arm {
          width: 105px;
          height: 31px;
          background: #e9b8ff;
          border: 5px solid #2e1065;
          border-radius: 30px;
          position: absolute;
          top: 160px;
        }

        .left .arm {
          right: -2px;
          transform: rotate(-25deg);
        }

        .right .arm {
          left: -2px;
          transform: rotate(25deg);
        }

        .legs {
          width: 185px;
          height: 78px;
          background: #581c87;
          border: 6px solid #2e1065;
          border-radius: 60px;
          position: absolute;
          bottom: 10px;
          left: 20px;
        }

        .wave {
          position: absolute;
          top: 43%;
          height: 95px;
          width: 310px;
          z-index: 2;
          opacity: .95;
        }

        .wave.left-wave { left: 250px; }

        .wave.right-wave {
          right: 250px;
          transform: scaleX(-1);
        }

        .wave path {
          fill: none;
          stroke: #ffffff;
          stroke-width: 4;
          stroke-linecap: round;
          stroke-linejoin: round;
          filter: drop-shadow(0 0 12px #ffffff);
          stroke-dasharray: 22 14;
          animation: audioWaveMove 1.1s linear infinite;
        }

        @keyframes audioWaveMove {
          from { stroke-dashoffset: 0; }
          to { stroke-dashoffset: -90; }
        }

        .login-card {
          width: 380px;
          background: rgba(255,255,255,.95);
          backdrop-filter: blur(10px);
          border-radius: 30px;
          padding: 28px 30px 30px;
          position: relative;
          z-index: 5;
          text-align: center;
          box-shadow: 0 25px 60px rgba(0,0,0,.2);
          margin-top: 28px;
        }

        .logo {
          font-size: 48px;
          color: #6d28d9;
          font-weight: bold;
          margin-bottom: 0;
        }

        .title {
          color: #24124d;
          font-size: 27px;
          margin: 4px 0 3px;
        }

        .subtitle {
          color: #6b6685;
          margin-bottom: 22px;
          font-size: 14px;
        }

        .input-box {
          height: 52px;
          border-radius: 13px;
          border: 1px solid #ddd;
          background: white;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 0 14px;
          margin-bottom: 15px;
        }

        .input-box input {
          border: none;
          outline: none;
          flex: 1;
          font-size: 14px;
          background: transparent;
          direction: rtl;
        }

        .input-box svg {
          color: #6d28d9;
        }

        .login-btn {
          width: 100%;
          height: 52px;
          border: none;
          border-radius: 13px;
          background: linear-gradient(135deg,#9333EA,#6D28D9);
          color: white;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          box-shadow: 0 10px 25px rgba(109,40,217,.35);
          margin-top: 6px;
        }

        .features {
          position: absolute;
          bottom: 24px;
          width: 90%;
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 24px;
          z-index: 5;
        }

        .feature {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .feature-icon {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: rgba(255,255,255,.15);
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 24px;
          backdrop-filter: blur(5px);
        }

        .feature h3 {
          margin: 0 0 4px;
          font-size: 16px;
        }

        .feature p {
          margin: 0;
          font-size: 12px;
          line-height: 1.5;
          opacity: .9;
        }

        @media (max-width: 1100px) {
          .character { opacity: .25; }
          .features { grid-template-columns: repeat(2,1fr); }
        }

        @media (max-width: 700px) {
          .character,
          .features,
          .wave {
            display: none;
          }

          .login-card {
            width: 92%;
          }

          .heart-frame {
            width: 500px;
          }
        }
      `}</style>

      <svg className="heart-frame" viewBox="0 0 900 600">
        <path d="M450 510 C110 270 210 40 405 150 C430 165 445 190 450 205 C455 190 470 165 495 150 C690 40 790 270 450 510" />
      </svg>

      <svg className="wave left-wave" viewBox="0 0 360 110">
        <path d="M0 55 L20 55 L30 35 L40 75 L55 20 L70 90 L85 40 L100 70 L115 15 L135 95 L150 50 L165 60 L180 35 L195 75 L210 25 L225 85 L240 55 L260 55 L280 40 L300 70 L320 55 L360 55" />
      </svg>

      <svg className="wave right-wave" viewBox="0 0 360 110">
        <path d="M0 55 L20 55 L30 35 L40 75 L55 20 L70 90 L85 40 L100 70 L115 15 L135 95 L150 50 L165 60 L180 35 L195 75 L210 25 L225 85 L240 55 L260 55 L280 40 L300 70 L320 55 L360 55" />
      </svg>

      <div className="character left">
        <div className="person">
          <div className="head"></div>
          <div className="body"></div>
          <div className="arm"></div>
          <div className="legs"></div>
        </div>
      </div>

      <div className="character right">
        <div className="person">
          <div className="head"></div>
          <div className="body"></div>
          <div className="arm"></div>
          <div className="legs"></div>
        </div>
      </div>

      <div className="login-card">
        <div className="logo">احكِ</div>

        <h1 className="title">مرحباً بك</h1>
        <p className="subtitle">تسجيل الدخول إلى لوحة تحكم الأدمن</p>

        <div className="input-box">
          <FaEnvelope />
          <input
            type="email"
            placeholder="البريد الإلكتروني"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-box">
          <FaLock />
          <input
            type="password"
            placeholder="كلمة المرور"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <FaEye />
        </div>
        {errorMessage && (
  <p
    style={{
      color: "#DC2626",
      fontSize: "14px",
      marginBottom: "12px",
      fontWeight: "600",
    }}
  >
    {errorMessage}
  </p>
)}

        <button className="login-btn" onClick={handleLogin}>
          تسجيل الدخول
        </button>
      </div>

      <div className="features">
        <div className="feature">
          <div className="feature-icon">
            <FaShieldAlt />
          </div>
          <div>
            <h3>آمن وموثوق</h3>
            <p>حماية بياناتك هي أولويتنا</p>
          </div>
        </div>

        <div className="feature">
          <div className="feature-icon">
            <FaHeart />
          </div>
          <div>
            <h3>دعم مستمر</h3>
            <p>إدارة ومتابعة على مدار الساعة</p>
          </div>
        </div>

        <div className="feature">
          <div className="feature-icon">
            <FaBolt />
          </div>
          <div>
            <h3>سريع وسهل</h3>
            <p>تجربة استخدام سلسة</p>
          </div>
        </div>

        
      </div>
    </div>
  );
}