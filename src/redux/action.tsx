import { createAsyncThunk } from "@reduxjs/toolkit"
import { loginUser, postData, SignUpUser } from "../lib/axios"
import { AsyncGet } from "../lib/AsyncGetSet"
import { UserDetailAfterLogin,profileUpdateData } from "../lib/firebase";


export const addToken = createAsyncThunk(
    'addtoken',
    async () => {
        const result:any = await AsyncGet('userDetail','array');
        return  result;
    } 
) 


export const signupUser = createAsyncThunk(
    'signupuser',
    async (body) => {
        const result = await SignUpUser('register', body)
        return result
    }
)

export const signinUser = createAsyncThunk(
    'signinuser',
    async (body:any) => {
        const result:any = await loginUser('auth/login', body);
        if(result?.status){
        const firebaseUserDetail:any = await UserDetailAfterLogin(body);
        return {result,firebaseUserDetail}  
        }else{
          const firebaseUserDetail={};  
         return {result,firebaseUserDetail}    
        }
    }
)
export const logout = createAsyncThunk(
    'logout',
    async (body) => {
        const result = await postData('logout', body)
        return result
    }
) 
export const updateProfile=createAsyncThunk(
    'updateprofile',
    async(body:any)=>{
        const result = await postData('auth/update-profile',body);
        console.log('hjjhjhjhj',result)
        const firebaseUserDetail:any = await profileUpdateData(result?.user?.user_detail?.firebase_user_id);
        return {result,firebaseUserDetail}  
    }
)




export const hideSwiperOption = createAsyncThunk(
    'hideSwiperOption',
    async () => {
        return false;
    }
)