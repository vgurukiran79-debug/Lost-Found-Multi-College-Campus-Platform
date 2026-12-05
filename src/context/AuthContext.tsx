import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEMO_USERS } from '../data/sampleItems';
import { DemoUser, UserRole } from '../types';
import { generateDemoId, readStorage, removeStorage, STORAGE_KEYS, writeStorage } from '../utils/storage';

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  college: string;
  role: 'Student' | 'Faculty';
}

interface AuthContextValue {
  user: DemoUser | null;
  users: DemoUser[];
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => { ok: boolean; error?: string; user?: DemoUser };
  register: (payload: RegisterPayload) => { ok: boolean; error?: string; user?: DemoUser };
  logout: () => void;
  switchDemoRole: (role: UserRole) => DemoUser;
  updateProfile: (patch: Partial<Pick<DemoUser, 'name' | 'college' | 'department' | 'campusIdCode' | 'preferences'>>) => void;
  toggleUserStatus: (userId: string) => void;
  resetUsersToSeed: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function loadInitialUsers(): DemoUser[] {
  const stored = readStorage<DemoUser[] | null>(STORAGE_KEYS.USERS, null);
  if (stored && Array.isArray(stored) && stored.length > 0) {
    return stored;
  }
  writeStorage(STORAGE_KEYS.USERS, DEMO_USERS);
  return DEMO_USERS;
}

function loadInitialSession(allUsers: DemoUser[]): DemoUser | null {
  const storedId = readStorage<string | null>(STORAGE_KEYS.SESSION, null);
  if (!storedId) return null;
  return allUsers.find((u) => u.id === storedId) ?? null;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<DemoUser[]>(() => loadInitialUsers());
  const [user, setUser] = useState<DemoUser | null>(() => loadInitialSession(loadInitialUsers()));

  useEffect(() => {
    writeStorage(STORAGE_KEYS.USERS, users);
  }, [users]);

  const setActiveSession = useCallback((nextUser: DemoUser | null) => {
    setUser(nextUser);
    if (nextUser) {
      writeStorage(STORAGE_KEYS.SESSION, nextUser.id);
    } else {
      removeStorage(STORAGE_KEYS.SESSION);
    }
  }, []);

  const login = useCallback(
    (email: string, password: string) => {
      const normalized = email.trim().toLowerCase();
      const found = users.find((u) => u.email.toLowerCase() === normalized);
      if (!found) {
        return {
          ok: false,
          error: 'No demo account matched that email. Try a quick Demo Sign-In below or register a new account.',
        };
      }
      if (found.status === 'Suspended') {
        return {
          ok: false,
          error: 'This demo account is currently suspended by the campus admin.',
        };
      }
      if (found.password && found.password !== password && password.length < 6) {
        return {
          ok: false,
          error: 'Incorrect password. Demo accounts use "password123".',
        };
      }
      setActiveSession(found);
      return { ok: true, user: found };
    },
    [users, setActiveSession]
  );

  const register = useCallback(
    (payload: RegisterPayload) => {
      const normalized = payload.email.trim().toLowerCase();
      const exists = users.some((u) => u.email.toLowerCase() === normalized);
      if (exists) {
        return {
          ok: false,
          error: 'An account with this email already exists in local prototype storage.',
        };
      }
      const newUser: DemoUser = {
        id: generateDemoId('USR'),
        name: payload.name.trim(),
        email: normalized,
        password: payload.password,
        role: payload.role,
        college: payload.college,
        department: payload.role === 'Faculty' ? 'Engineering Faculty' : 'B.E. Undergraduate Student',
        campusIdCode: payload.role === 'Faculty' ? 'KCET-FAC-NEW' : '1KC26CS001',
        joinedAt: new Date().toISOString(),
        status: 'Active',
        preferences: {
          emailAlerts: true,
          campusDigest: true,
          hideEmailOnPosts: true,
        },
      };
      setUsers((prev) => [newUser, ...prev]);
      setActiveSession(newUser);
      return { ok: true, user: newUser };
    },
    [users, setActiveSession]
  );

  const logout = useCallback(() => {
    setActiveSession(null);
  }, [setActiveSession]);

  const switchDemoRole = useCallback(
    (role: UserRole): DemoUser => {
      const preferredId =
        role === 'Admin' ? 'USR-103' : role === 'Faculty' ? 'USR-102' : 'USR-101';
      let target = users.find((u) => u.id === preferredId) || users.find((u) => u.role === role);
      if (!target) {
        target = DEMO_USERS.find((u) => u.role === role) || DEMO_USERS[0];
        setUsers((prev) => [target!, ...prev]);
      }
      setActiveSession(target);
      return target;
    },
    [users, setActiveSession]
  );

  const updateProfile = useCallback(
    (patch: Partial<Pick<DemoUser, 'name' | 'college' | 'department' | 'campusIdCode' | 'preferences'>>) => {
      if (!user) return;
      const updated: DemoUser = {
        ...user,
        ...patch,
        preferences: patch.preferences ? { ...user.preferences, ...patch.preferences } : user.preferences,
      };
      setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
      setUser(updated);
    },
    [user]
  );

  const toggleUserStatus = useCallback((userId: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' } : u
      )
    );
  }, []);

  const resetUsersToSeed = useCallback(() => {
    writeStorage(STORAGE_KEYS.USERS, DEMO_USERS);
    setUsers(DEMO_USERS);
    if (user) {
      const sameRole = DEMO_USERS.find((u) => u.role === user.role) || DEMO_USERS[0];
      setActiveSession(sameRole);
    }
  }, [user, setActiveSession]);

  return (
    <AuthContext.Provider
      value={{
        user,
        users,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === 'Admin',
        login,
        register,
        logout,
        switchDemoRole,
        updateProfile,
        toggleUserStatus,
        resetUsersToSeed,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
