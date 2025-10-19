import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface IEmail{
   email:string
}

const initialState:IEmail = {
   email: ""
}

const EmailSlice = createSlice({
   name:"email",
   initialState,
   reducers:{
      setEmail:(state,action:PayloadAction<string>)=>{
         state.email = action.payload
      }
   }
})
export const {setEmail} = EmailSlice.actions
export default EmailSlice.reducer