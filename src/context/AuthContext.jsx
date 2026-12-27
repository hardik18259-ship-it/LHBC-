import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const SESSION_KEY = 'lionheart_auth_user';
const USERS_KEY = 'lh_registered_users';

const COACH_EMAIL = 'pravin@gmail.com';
const COACH_PASSWORD = 'Mithi$1412';

export const AuthContext = createContext(null);

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readJson(SESSION_KEY, null));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const syncSession = () => {
      setUser(readJson(SESSION_KEY, null));
    };
    window.addEventListener('storage', syncSession);
    return () => window.removeEventListener('storage', syncSession);
  }, []);

  const persistSession = useCallback((nextUser) => {
    if (nextUser) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(nextUser));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
    setUser(nextUser);
  }, []);

  const login = useCallback(
    async (email, password) => {
      setLoading(true);
      try {
        const normalizedEmail = String(email || '').trim().toLowerCase();
        const rawPassword = String(password || '');

        if (!normalizedEmail || !rawPassword) {
          throw new Error('Please enter both email and password.');
        }

        // Strict Head Coach Login
        if (normalizedEmail === COACH_EMAIL) {
          if (rawPassword !== COACH_PASSWORD) {
            throw new Error('Invalid coach password.');
          }
          const coachUser = {
            name: 'Coach Pravin Gohil',
            email: COACH_EMAIL,
            role: 'coach',
          };
          persistSession(coachUser);
          return coachUser;
        }

        // Registered Boxer / Member Login
        const users = readJson(USERS_KEY, {});
        const existing = users[normalizedEmail];

        if (existing) {
          if (existing.password && existing.password !== rawPassword) {
            throw new Error('Incorrect password. Please try again.');
          }
          const memberUser = {
            name: existing.name || normalizedEmail.split('@')[0],
            email: normalizedEmail,
            role: existing.role === 'admin' ? 'admin' : 'boxer',
          };
          persistSession(memberUser);
          return memberUser;
        }

        // Demo fallback for new boxer accounts
        const fallbackBoxer = {
          name: normalizedEmail.split('@')[0],
          email: normalizedEmail,
          role: 'boxer',
        };
        persistSession(fallbackBoxer);
        return fallbackBoxer;
      } finally {
        setLoading(false);
      }
    },
    [persistSession]
  );

  const signup = useCallback(
    async ({ name, email, password }) => {
      setLoading(true);
      try {
        const normalizedEmail = String(email || '').trim().toLowerCase();
        const cleanName = String(name || '').trim();
        const rawPassword = String(password || '');

        if (!cleanName || !normalizedEmail || !rawPassword) {
          throw new Error('All fields are required.');
        }

        // Block anyone from registering the reserved coach account
        if (normalizedEmail === COACH_EMAIL) {
          throw new Error('This email is reserved for Head Coach access.');
        }

        const users = readJson(USERS_KEY, {});
        if (users[normalizedEmail]) {
          throw new Error('An account with this email already exists.');
        }

        const record = {
          name: cleanName,
          email: normalizedEmail,
          password: rawPassword,
          role: 'boxer',
          createdAt: new Date().toISOString(),
        };

        localStorage.setItem(
          USERS_KEY,
          JSON.stringify({ ...users, [normalizedEmail]: record })
        );

        const sessionUser = {
          name: cleanName,
          email: normalizedEmail,
          role: 'boxer',
        };
        persistSession(sessionUser);
        return sessionUser;
      } finally {
        setLoading(false);
      }
    },
    [persistSession]
  );

  const logout = useCallback(() => {
    persistSession(null);
  }, [persistSession]);

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export default AuthContext;