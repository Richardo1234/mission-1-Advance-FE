import { useAuthStore } from "../store/authStore";
import { loginApi } from "../api/authApi";

export const useLogin = () => {
  const { setUser, setLoading, setError } = useAuthStore();

  const login = async (name, password) => {
    setLoading(true);
    try {
      const res = await loginApi({ name, password });
      setUser(res.user, res.token);
      return { success: true };
    } catch (err) {
      setError(err.message || "Login failed");
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  return { login };
};

