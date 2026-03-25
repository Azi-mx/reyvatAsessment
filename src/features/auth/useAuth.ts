import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/app/store";
import { loginAsync, logout } from "./authSlice";

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user, token, status, error } = useSelector(
    (state: RootState) => state.auth,
  );

  const login = (credentials: { username: string; password: string }) => {
    return dispatch(loginAsync(credentials));
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return {
    user,
    token,
    isAuthenticated: !!token && !!user,
    status,
    error,
    login,
    logout: handleLogout,
  };
};
