import type React from "react";
import { createContext, useCallback, useContext, useMemo, useState } from "react";

export interface MockUser {
  name: string;
  email: string;
}

interface MockAuthContextValue {
  user: MockUser;
  signIn: (email?: string, name?: string) => void;
  signOut: () => void;
}

const DEFAULT_USER: MockUser = {
  name: "UIUX Designer",
  email: "designer@uiux.local",
};

const STORAGE_KEY = "uiux-portal-mock-user";

const MockAuthContext = createContext<MockAuthContextValue>({
  user: DEFAULT_USER,
  signIn: () => {},
  signOut: () => {},
});

export const MockAuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<MockUser>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<MockUser>;
        if (parsed.name && parsed.email) {
          return { name: parsed.name, email: parsed.email };
        }
      }
    } catch {
      // ignore invalid storage
    }
    return DEFAULT_USER;
  });

  const signIn = useCallback((email?: string, name?: string) => {
    const cleanEmail = email?.trim() || DEFAULT_USER.email;
    const derivedName =
      name?.trim() ||
      cleanEmail
        .split("@")[0]
        .replace(/[._-]+/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
    const nextUser: MockUser = {
      name: derivedName || DEFAULT_USER.name,
      email: cleanEmail,
    };
    setUser(nextUser);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
    } catch {
      // ignore storage quota errors
    }
  }, []);

  const signOut = useCallback(() => {
    setUser(DEFAULT_USER);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  const value = useMemo(
    () => ({ user, signIn, signOut }),
    [user, signIn, signOut],
  );

  return (
    <MockAuthContext.Provider value={value}>
      {children}
    </MockAuthContext.Provider>
  );
};

export const useMockAuth = () => useContext(MockAuthContext);
