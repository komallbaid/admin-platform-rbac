import React, { createContext, useState, useEffect, ReactNode } from "react";

type UserContextType = {
  role: string;
  setRole: (role: string) => void;
  userId: string;
  setUserId: (id: string) => void;
};

export const UserContext = createContext<UserContextType>({
  role: "User",
  setRole: () => {},
  userId: "1",
  setUserId: () => {},
});

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [role, setRole] = useState<string>(localStorage.getItem("x-user-role") || "User");
  const [userId, setUserId] = useState<string>(localStorage.getItem("x-user-id") || "1");

  useEffect(() => {
    localStorage.setItem("x-user-role", role);
    localStorage.setItem("x-user-id", userId);
  }, [role, userId]);

  return (
    <UserContext.Provider value={{ role, setRole, userId, setUserId }}>
      {children}
    </UserContext.Provider>
  );
};
