import { LoginProps, ResponseProps, SignInProps, UserProps } from "@/types/types";
import AsyncStorage from "@react-native-async-storage/async-storage";

/*
    This is for demo purposes only, 
    SAVING / STORING of sensitive data must not be saved in async storage,

*/


const USER_KEY = "user";

export const register = async (data: SignInProps): Promise<boolean> => {

    try {
        await saveObject(data)
        return true
    } catch (error: any) {
        console.log("Error during sign up: ", error)
        return false
    }


}

export const signIn = async(email: string, password: string) : Promise<UserProps | null> => {

    try {
        let data = await getSaveUser();
        return data 
        
    } catch (error: any) {
        console.log("An error has occurred: ", error)
        return null;
    }
   
}

export const validateSignIn = async (data: SignInProps) : Promise<ResponseProps> => {
    let response: ResponseProps = {
        success: true,
        message: ""
    }

    if (data.email === "" || data.password === "" || data.name === "") {
        response.message = "Please fill all the fields"
        response.success = false;
        return response;
    }

    if (!isEmailValid(data.email)) {
        response.message = "Invalid email."
        response.success = false;
        return response;
    }

    if (data.password.trim().length < 6) {
        response.message = "Password length must be greater than 5 characters."
        response.success = false;
        return response;
    }

    

    return response;
}

export const validateLogIn = async (data: LoginProps) : Promise<ResponseProps> => {
    let response: ResponseProps = {
        success: true,
        message: ""
    }

    if (data.email === "" || data.password === "") {
        response.message = "Please fill all the fields"
        response.success = false;
        return response;
    }

    if (!isEmailValid(data.email)) {
        response.message = "Invalid email."
        response.success = false;
        return response;
    }

    if (data.password.trim().length < 6) {
        response.message = "Password length must be greater than 5 characters."
        response.success = false;
        return response;
    }
    if (data.email !== "admin@yopmail.com" || data.password !== "admin123") {
        response.message = "Invalid username or password"
        response.success = false;
        return response;
    }

    return response;
}

const getSaveUser = async () => {
    try {
        const jsonValue = await AsyncStorage.getItem(USER_KEY);
        console.log("JSON VALUE:: ", jsonValue)
        return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
        console.log("Error retrieving user: ", error)
    }
}

export const isUserSignedIn = async (): Promise<UserProps | undefined> => {
    try {
        return await getSaveUser();
    } catch (error: any) {
        console.log("error checking sign in: ", error)
    }
} 

export const signOut = async (data: UserProps) => {
     await AsyncStorage.removeItem(USER_KEY);
     await saveObject(data);
}

const saveObject = async (data: UserProps) => {
    try {
        const jsonValue = JSON.stringify(data);
        await AsyncStorage.setItem(USER_KEY, jsonValue);
    } catch (e) {
    console.error('Error saving user:', e);
    }
};


function isEmailValid(email: string) {
    let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    return reg.test(email);
}