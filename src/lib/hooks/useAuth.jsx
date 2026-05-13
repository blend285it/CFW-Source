import { createContext, useContext, useMemo } from "react";
import { useLocalStorage } from "./useLocalStorage";
import axios from "axios";
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setUser] = useLocalStorage("session", null);

  const loggedIn = async (data) => {
    try {
      let response = await axios.post(
        "/api/xcenter/v1/users/auth",
        {
          username: data.user,
          password: data.pass,
        }
      );
      if (response.data.status === 200) {
        setUser(response.data.token);
      }
      else {
        if (response.data.status === 401) {
          alert("Error: Wrong Password.");
        }
        else{
          alert("Error: Wrong Username.");
        }
      }

    } catch (error) {
      console.log(error.message)
      alert("Something went wrong");
    }
  };

  const loggedOut = () => {
    setUser(null);
  };

  const value = useMemo(
    () => ({
      token,
      loggedIn,
      loggedOut
    }),
    [token]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};