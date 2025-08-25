import {
  isUserSignedIn,
  register,
  signIn,
  signOut,
} from "@/services/authService";
import { AuthContextProps, SignInProps, UserProps } from "@/types/types";
import { useRouter } from "expo-router";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

export const AuthContext = createContext<AuthContextProps>({
  user: null,
  signUp: async () => {},
  logIn: async () => {},
  logOut: async () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const router = useRouter();

  const [user, setUser] = useState<UserProps | null>(null);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    let data = await isUserSignedIn();
    if (data != null && data?.isLogin) {
      setUser(data);
      gotoHomePage();
    } else {
      gotoLoginPage();
    }
  };

  const logIn = async (email: string, password: string) => {
    try {
      const data = await signIn(email, password);
      if (data) {
        data.isLogin = true;
        setUser(data);
        router.replace("/(main)/home");
      } else {
        throw new Error("No user found.");
      }
    } catch (error: any) {
      console.log("An expected error has occurred: ", error);
      throw error.message;
    }
  };

  const signUp = async (email: string, password: string, name: string) => {
    const data: SignInProps = {
      name: name,
      email: email,
      password: password,
      isLogin: true,
    };

    await register(data);
    await loadProfile();
  };

  const gotoHomePage = () => {
    setTimeout(() => {
      router.replace("/(main)/home");
    }, 1500);
  };

  const gotoLoginPage = () => {
    setTimeout(() => {
      router.replace("/(auth)/login");
    }, 1500);
  };

  const logOut = async () => {
    let userUpdate = { ...user, isLogin: false };
    await signOut(userUpdate as UserProps);
    setUser(null);

    router.replace("/(auth)/login");
  };

  return (
    <AuthContext.Provider value={{ user, logIn, signUp, logOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
