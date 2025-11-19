import { createContext, useContext, useState, ReactNode } from "react";

export interface User {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  postal_code?: string;
  role?: string;
}

interface AuthContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);

  // Mode statique : pas de chargement depuis localStorage
  // Les données ne sont conservées qu'en mémoire pour la session en cours

  const login = (userData: User) => {
    // Sauvegarde uniquement en mémoire (pas de localStorage, pas de BDD)
    setUser(userData);
  };

  const logout = () => {
    // Suppression uniquement de la mémoire
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

