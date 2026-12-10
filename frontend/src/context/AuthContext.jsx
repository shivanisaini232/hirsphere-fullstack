
import { createContext, useContext, useState } from "react";
import API from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");

    try {
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(false);

  // SAVE LOGIN SESSION
  const saveSession = (data) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    setUser(data.user);
  };

  // LOGIN USER
  const login = async (emailOrCredentials, password) => {
    setLoading(true);

    try {
      // Supports both object and separate arguments
      const credentials =
        typeof emailOrCredentials === "object"
          ? emailOrCredentials
          : {
              email: emailOrCredentials,
              password: password
            };

      const response = await API.post(
        "/auth/login",
        credentials
      );

      saveSession(response.data);

      return response.data;

    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Login failed. Please try again.";

      throw new Error(message);

    } finally {
      setLoading(false);
    }
  };

  // REGISTER USER
  const register = async (userData) => {
    setLoading(true);

    try {
      const response = await API.post(
        "/auth/register",
        userData
      );

      saveSession(response.data);

      return response.data;

    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Registration failed.";

      throw new Error(message);

    } finally {
      setLoading(false);
    }
  };

  // LOGOUT USER
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
