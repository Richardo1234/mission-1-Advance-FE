import { useAuthStore } from "../store/authStore";
import { updatePasswordApi } from "../api/authApi";

export const useUpdatePassword = () => {
  const { user, setLoading, setError } = useAuthStore();

  const updatePassword = async (oldPassword, newPassword) => {
    if (!user) return { success: false, message: "Not logged in" };

    setLoading(true);
    try {
      await updatePasswordApi(user.id, { oldPassword, newPassword });
      return { success: true };
    } catch (err) {
      setError(err.message || "Update password failed");
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  return { updatePassword };
};
