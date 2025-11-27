import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    console.log(email);
    try {
      const res = await fetch("/data/users.json");
      const users = await res.json();

      const foundUser = users.find(
        (u) => u.email === email && u.password === password
      );
      console.log(foundUser);
      if (foundUser) {
        setUser(foundUser);
        localStorage.setItem("user", JSON.stringify(foundUser));
        return { success: true };
      } else {
        return { success: false, message: "Invalid email or password" };
      }
    } catch (err) {
      return { success: false, message: "Error loading users" };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
