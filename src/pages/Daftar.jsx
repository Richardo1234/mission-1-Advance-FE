import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useRegister } from "../hooks/useRegister";
import { useAuthStore } from "../store/authStore";
import "../styles/auth.css";

function Register() {
  const { register } = useRegister();
  const { isLoading, error, user } = useAuthStore();

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Konfirmasi password tidak sama!");
      return;
    }

    const result = await register(name, password);
    if (result.success) {
      alert("Register berhasil!");
      navigate("/"); // kembali ke halaman login
    }
  };

  return (
    <div
      className="body"
      id="register-body"
      style={{
        backgroundImage: `url(/Untuk_Bg/latar_belalakng_daftar.jpg)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
      }}
    >
      <main className="container">
        {/* Header */}
        <div className="header">
          <img
            className="logo"
            src="/Untuk Halaman Login/Logo (1).png"
            alt="logo"
          />
          <div className="header-title">
            <h1>Daftar</h1>
            <p>Selamat datang</p>
          </div>
        </div>

        {/* Error / Success */}
        {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
        {user && (
          <p style={{ color: "green", textAlign: "center" }}>
            Akun dibuat: {user.name}
          </p>
        )}

        {/* Form */}
        <form className="form-container" onSubmit={handleRegister}>
          {/* Username */}
          <div className="form-input">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              name="username"
              id="username"
              placeholder="Masukkan username"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="form-input">
            <label htmlFor="password">Kata Sandi</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              id="password"
              placeholder="Masukkan kata sandi"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <img
              src={
                showPassword
                  ? "/Untuk Halaman Login/mata terbuka.png"
                  : "/Untuk Halaman Login/eye-off.jpg"
              }
              alt="toggle-eye"
              style={{ cursor: "pointer" }}
              onClick={() => setShowPassword(!showPassword)}
            />
          </div>

          {/* Confirm Password */}
          <div className="form-input" id="confirmation-password">
            <label htmlFor="password-confirmation">Konfirmasi Kata Sandi</label>
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="password-confirmation"
              id="password-confirmation"
              placeholder="Masukkan kata sandi"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            <img
              src={
                showConfirmPassword
                  ? "/Untuk Halaman Login/mata terbuka.png"
                  : "/Untuk Halaman Login/eye-off.jpg"
              }
              alt="toggle-eye"
              style={{ cursor: "pointer" }}
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            />
          </div>

          {/* Info tambahan */}
          <div className="form-additional-info">
            <p>
              Sudah punya akun?{" "}
              <Link id="register" to="/">
                Masuk
              </Link>
            </p>
          </div>

          {/* Action */}
          <div className="form-action">
            <button className="button" type="submit" disabled={isLoading}>
              {isLoading ? "Loading..." : "Daftar"}
            </button>
            <p>Atau</p>
            <button type="button">
              <img
                id="google-icon"
                src="/Untuk Halaman Login/logo google.png"
                alt="google-icon"
              />
              Daftar dengan Google
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default Register;
