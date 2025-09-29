import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { useUpdatePassword } from "../hooks/useUpdatePassword";
import { useDeleteAccount } from "../hooks/useDeleteAccount";
import "../styles/auth.css";

function ProfilSaya() {
  const { user, isLoading, error } = useAuthStore();
  const { updatePassword } = useUpdatePassword();
  const { deleteAccount } = useDeleteAccount();

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  if (!user) {
    navigate("/"); // redirect kalau belum login
  }

  const handleUpdate = async (e) => {
    e.preventDefault();
    const result = await updatePassword(oldPassword, newPassword);
    if (result.success) {
      alert("Password berhasil diubah!");
      setOldPassword("");
      setNewPassword("");
    } else {
      alert("Gagal mengubah password!");
    }
  };

 const handleDelete = async () => {
  if (window.confirm("Yakin ingin hapus akun?")) {
    const result = await deleteAccount(); 
    if (result.success) {
      alert("Akun dihapus!");
      navigate("/");
    } else {
      alert("Gagal menghapus akun!");
    }
  }
};

  return (
    <div
      className="bg"
      style={{
        backgroundImage: `url(/Untuk Halaman Login/latar_belakang.jpg)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
      }}
    >
      {/* Tombol kembali ke beranda */}
      <button
        onClick={() => navigate("/beranda")}
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          backgroundColor: "green",
          color: "white",
          padding: "8px 16px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        ← Kembali ke Beranda
      </button>

      <main className="container">
        <div className="header">
          <h1>Pengaturan Akun</h1>
          <p>Ubah password atau hapus akun</p>
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <form onSubmit={handleUpdate} className="form-container">
          {/* Password lama */}
          <div className="form-input">
            <label>Password Lama</label>
            <input
              type={showPassword ? "text" : "password"}
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              placeholder="Masukkan password lama"
              required
            />
          </div>

          {/* Password baru */}
          <div className="form-input">
            <label>Password Baru</label>
            <input
              type={showPassword ? "text" : "password"}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Masukkan password baru"
              required
            />
            <img
              src={
                showPassword
                  ? "/Untuk Halaman Login/mata terbuka.png"
                  : "/Untuk Halaman Login/eye-off.jpg"
              }
              alt="toggle-eye"
              style={{ cursor: "pointer", marginLeft: "8px", width: "24px" }}
              onClick={() => setShowPassword(!showPassword)}
            />
          </div>

          <button className="button" type="submit" disabled={isLoading}>
            {isLoading ? "Updating..." : "Ubah Password"}
          </button>
        </form>

        <hr style={{ margin: "20px 0" }} />

        <button
          className="button"
          style={{ backgroundColor: "red" }}
          onClick={handleDelete}
          disabled={isLoading}
        >
          {isLoading ? "Deleting..." : "Hapus Akun"}
        </button>
      </main>
    </div>
  );
}

export default ProfilSaya;
