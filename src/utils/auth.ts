// utils/auth.ts
import { jwtDecode } from "jwt-decode";
import { AppDispatch } from "@/redux/store";
import { logout } from "@/redux/features/auth/authSlice";
// adjust path

// -------------------- JWT Helper --------------------
export type JwtPayload = {
  exp: number; // expiry in seconds
  iat: number;
  userId: string;
  email: string;
  role: string;
};

/**
 * Get token expiry time in milliseconds
 */
export const getTokenExpiryTime = (token: string): number | null => {
  try {
    const decoded = jwtDecode<JwtPayload>(token);
    return decoded.exp * 1000; // convert seconds to milliseconds
  } catch (error) {
    console.error("Invalid token:", error);
    return null;
  }
};

// -------------------- Auto Logout --------------------
let logoutTimer: NodeJS.Timeout | null = null;

/**
 * Schedule automatic logout based on token expiration
 */
export const scheduleAutoLogout = (token: string, dispatch: AppDispatch) => {
  const expiryTime = getTokenExpiryTime(token);
  if (!expiryTime) return;

  const delay = expiryTime - Date.now();
  if (delay <= 0) {
    dispatch(logout());
    return;
  }

  if (logoutTimer) clearTimeout(logoutTimer);

  logoutTimer = setTimeout(() => {
    dispatch(logout());
  }, delay);
};
