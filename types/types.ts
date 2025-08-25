import { TextInput, TextInputProps, TextStyle, TouchableOpacityProps, ViewStyle } from "react-native";

export interface UserProps {
    email: string;
    name: string;
    isLogin: boolean;
}

export interface SignInProps {
    email: string;
    name: string;
    password: string;
    isLogin: boolean;
}

export interface LoginProps {
    email: string;
    password: string;
}

export type AuthContextProps = {
    user: UserProps | null;
    logIn: (email: string, password: string) => Promise<void>;
    signUp: (
        email: string,
        password: string,
        name: string,
    ) => Promise<void>;
    logOut: () => Promise<void>;

}

export interface InputProps extends TextInputProps {
  icon?: React.ReactNode;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  inputRef?: React.RefObject<TextInput>;
  setShowPassword?: React.Dispatch<React.SetStateAction<boolean>>;
  isPassword?: boolean;
}

export interface CustomButtonProps extends TouchableOpacityProps {
  style?: ViewStyle;
  onPress?: () => void;
  children: React.ReactNode;
}

export interface ResponseProps {
    success: boolean;
    message: string;
}