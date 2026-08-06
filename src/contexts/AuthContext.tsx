import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { ID, type Models } from 'appwrite';
import { account, isAppwriteConfigured } from '../lib/appwrite';

type AuthUser = Models.User<Models.Preferences>;

type AuthContextValue = {
  user: AuthUser | null;
  loading: boolean;
  configured: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const configured = isAppwriteConfigured();

  useEffect(() => {
    if (!configured) {
      setLoading(false);
      return;
    }
    account
      .get()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, [configured]);

  async function login(email: string, password: string) {
    await account.createEmailPasswordSession({ email, password });
    setUser(await account.get());
  }

  async function signup(name: string, email: string, password: string) {
    await account.create({ userId: ID.unique(), email, password, name });
    await login(email, password);
  }

  async function logout() {
    await account.deleteSession({ sessionId: 'current' });
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, configured, login, signup, logout }}>{children}</AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
