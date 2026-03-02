import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // 🔹 DEMO USERS (FOR PROTOTYPE ONLY)
  const demoUsers = [
    {
      role: "student",
      username: "student",
      password: "student123",
    },
    {
      role: "teacher",
      username: "teacher",
      password: "teacher123",
    },
  ];

  // 🔹 LOGIN FUNCTION
  const login = (username, password) => {
  console.log("Trying login with:", username, password);

  const foundUser = demoUsers.find(
    (u) => u.username === username && u.password === password
  );

  console.log("Login result:", foundUser);

  if (foundUser) {
    setUser(foundUser);
    localStorage.setItem("user", JSON.stringify(foundUser));
    return foundUser;
  }

  return null;
};

  // 🔹 LOGOUT FUNCTION
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  // 🔹 KEEP USER LOGGED IN AFTER REFRESH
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
  
}

export function useAuth() {
  return useContext(AuthContext);
  
}