import { useAuthStore } from "../store/authStore";
import { registerApi } from "../api/authApi";

export const useRegister = () => {
  const { setUser, setLoading, setError } = useAuthStore();

  const register = async (name, password) => {
    setLoading(true);
    try {
      const res = await registerApi({ name, password });
      setUser(res.user, res.token);
      return { success: true };
    } catch (err) {
      setError(err.message || "Register failed");
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  return { register };
};
