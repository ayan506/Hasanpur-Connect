import { create } from "zustand";

type UserRole = "visitor" | "business_owner" | "admin" | null;

interface AuthState {
  role: UserRole;
  setRole: (role: UserRole) => void;
  logout: () => void;
}

export const useAuth = create<AuthState>((set) => {
  // Initialize from localStorage if available
  const storedRole = typeof window !== "undefined" ? localStorage.getItem("user_role") as UserRole : null;
  
  return {
    role: storedRole,
    setRole: (role) => {
      if (typeof window !== "undefined") {
        if (role) {
          localStorage.setItem("user_role", role);
        } else {
          localStorage.removeItem("user_role");
        }
      }
      set({ role });
    },
    logout: () => {
      if (typeof window !== "undefined") {
        localStorage.removeItem("user_role");
      }
      set({ role: null });
    },
  };
});
