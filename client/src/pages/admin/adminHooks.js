import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { clearToken } from "../../api/api.js";

export const useLogout = () => {
  const navigate = useNavigate();
  return useCallback(() => {
    clearToken();
    navigate("/admin", { replace: true });
  }, [navigate]);
};