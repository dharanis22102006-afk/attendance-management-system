import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import loginBg from "../assets/login.jpg";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Disable scroll only on login page
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const handleLogin = async () => {
  try {
    const res = await fetch("http://localhost:5000/api/staff/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Login failed");
      return;
    }

    localStorage.setItem("staff", JSON.stringify(data.staff));
    navigate("/dashboard");
  } catch (err) {
    alert("Server not reachable");
  }
};

  return (
    <div
      style={{
        backgroundImage: `url(${loginBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "150px",
      }}
    >
      <h1
        style={{
          color: "#fff",
          marginBottom: "4rem",
          letterSpacing: "2px",
          fontSize: "40px",
        }}
      >
        LOGIN
      </h1>

      <div
        style={{
          width: "400px",
          padding: "2.5rem",
          borderRadius: "16px",
          background: "rgba(187, 189, 192, 0.29)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <label>Email :</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="staff@ksrce.ac.in"
          style={{
            padding: "10px",
            borderRadius: "10px",
            border: "none",
            marginBottom: "1.5rem",
          }}
        />

        <label>Password :</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "10px",
            border: "none",
            marginBottom: "2rem",
          }}
        />

        <button
          onClick={handleLogin}
          disabled={loading}
          style={{
            padding: "13px",
            borderRadius: "10px",
            border: "none",
            fontSize: "16px",
            cursor: "pointer",
            backgroundColor: "#94d845",
            fontWeight: "600",
          }}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </div>
    </div>
  );
};

export default Login;
