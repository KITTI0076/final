import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = e => {
    e.preventDefault();
    setError("");

    if (username === "admin" && password === "1234") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userType", "admin");
      localStorage.setItem("loginUser", username);
      navigate("/files");
    } else {
      setError("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
    }
  };

  const handleGuestLogin = () => {
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("loginUser", "guest");
    localStorage.setItem("userType", "guest");
    navigate("/files");
  };

  return (
    <div style={{ 
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{
        background: "#fff",
        padding: "40px 32px",
        borderRadius: "20px",
        boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
        width: "100%",
        maxWidth: "380px"
      }}>
        <h2 style={{ textAlign: "center", marginBottom: 24, color: "#333" }}>เข้าสู่ระบบ</h2>
        
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="ชื่อผู้ใช้"
            value={username}
            onChange={e => setUsername(e.target.value)}
            style={{
              width: "100%",
              marginBottom: 16,
              padding: "12px 14px",
              fontSize: 16,
              borderRadius: 12,
              border: "1px solid #ddd",
              outline: "none",
              transition: "all 0.2s"
            }}
            required
            onFocus={e => e.target.style.border = "1px solid #667eea"}
            onBlur={e => e.target.style.border = "1px solid #ddd"}
          />
          <input
            type="password"
            placeholder="รหัสผ่าน"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{
              width: "100%",
              marginBottom: 16,
              padding: "12px 14px",
              fontSize: 16,
              borderRadius: 12,
              border: "1px solid #ddd",
              outline: "none",
              transition: "all 0.2s"
            }}
            required
            onFocus={e => e.target.style.border = "1px solid #667eea"}
            onBlur={e => e.target.style.border = "1px solid #ddd"}
          />
          {error && <p style={{ color: "red", marginBottom: 16, textAlign: "center" }}>{error}</p>}
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              fontSize: 16,
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "#fff",
              border: "none",
              borderRadius: 12,
              cursor: "pointer",
              fontWeight: "bold",
              transition: "transform 0.2s"
            }}
            onMouseEnter={e => e.target.style.transform = "scale(1.02)"}
            onMouseLeave={e => e.target.style.transform = "scale(1)"}
          >
            เข้าสู่ระบบ
          </button>
        </form>

        <button
          onClick={handleGuestLogin}
          style={{
            width: "100%",
            marginTop: 16,
            padding: "12px",
            fontSize: 16,
            background: "#f5f5f5",
            color: "#333",
            border: "1px solid #ddd",
            borderRadius: 12,
            cursor: "pointer",
            fontWeight: "bold",
            transition: "background 0.2s"
          }}
          onMouseEnter={e => e.target.style.background = "#eee"}
          onMouseLeave={e => e.target.style.background = "#f5f5f5"}
        >
          เข้าสู่ระบบผู้เข้าใช้ทั่วไป
        </button>
      </div>
    </div>
  );
}
