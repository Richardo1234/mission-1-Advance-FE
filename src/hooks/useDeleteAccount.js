import { useAuthStore } from "../store/authStore";
import { deleteAccountApi } from "../api/authApi";

export const useDeleteAccount = () => {
  const { user, clearAuth, setLoading, setError } = useAuthStore();

  const deleteAccount = async (name, password) => {
    if (!user) return { success: false, message: "Not logged in" };

    setLoading(true);
    try {
      await deleteAccountApi(user.id); // kirim id sesuai API
      clearAuth();
      return { success: true };
    } catch (err) {
      setError(err.message || "Delete account failed");
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  return { deleteAccount };
};
