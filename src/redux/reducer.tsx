import {createSlice } from '@reduxjs/toolkit'

import { addToken, hideSwiperOption, signinUser, signupUser,updateProfile } from './action';
import { AsyncRemove, AsyncSet } from '../lib/AsyncGetSet';

const initialState = {
    token: null,
    loading: false,
    error: false,
    message: "",
    role:"",
    userData:[],
    firebaseDetail:[],
    swiperShow:true
}

const Reducer = createSlice({
  name: 'user',
  initialState,
  reducers: {

    logout: (state, action) => {
        state.token = null
        AsyncRemove('userDetail');
    }

  },
  extraReducers: (builder) => {

    builder.addCase(addToken.fulfilled, (state, action) => {
                  if(action.payload){
                    state.token = action.payload.result.token
                    state.loading = false;
                    state.role = action.payload.result.role.name;
                    state.userData = action.payload.result;
                    state.firebaseDetail = action.payload.firebaseUserDetail;
                    state.message="User Login Successfully"
                  }else{
                    state.loading = false;
                  }
    }),

        builder.addCase(addToken.pending, (state, action) => {
            state.loading = true
            }),

            builder.addCase(hideSwiperOption.fulfilled, (state, action) => {
              state.swiperShow = false;
              AsyncSet('hideSwiper', 'false', 'string');
            }),
            builder.addCase(hideSwiperOption.pending, (state, action) => {
              state.loading = true;
              AsyncSet('hideSwiper', 'false', 'string');
            }),

      builder.addCase(signupUser.fulfilled, (state, action) => {
        state.loading = false
        state.message="Registeration successsfull"
      }),
      builder.addCase(signupUser.pending, (state, action) => {
          state.loading = true
        }),  
      
        builder.addCase(signinUser.pending, (state, action) => {
          state.loading = true
        }),
  
      builder.addCase(signinUser.fulfilled, (state, action) => {
             if(action.payload.result.status){
                state.token = action.payload.result.token
                state.loading = false;
                state.role = action.payload.result.role.name;
                state.userData = action.payload.result;
                state.firebaseDetail = action.payload.firebaseUserDetail;
                state.message="User Login Successfully"
                AsyncSet('userDetail',action.payload,'array');
                AsyncSet('access_token',action.payload.result.token,'string');
             }else{
              state.loading = false;
             }
      }),
      builder.addCase(updateProfile.pending,(state, action)=>{
        state.loading = true
        state.message="";
      }),
      builder.addCase(updateProfile.fulfilled,(state, action)=>{
           try {
                state.token = action.payload.result.token
                state.loading = false;
                state.role = action.payload.result.role.name;
                state.userData = action.payload.result;
                state.firebaseDetail = action.payload.firebaseUserDetail;
                state.message="Updates to user profiles were completed successfully."
            AsyncSet('userDetail',action.payload,'array');
           } catch (error) {
            state.loading = false;
           }
            })


  },
})
export const { logout } = Reducer.actions
export default Reducer.reducer