import { useAppDispatch } from "../../hooks/redux"
import { setEmail } from "../../store/EmailSlice"
import Logo from "../ui/Logo/Logo"
import s from "./Auth.module.sass" 
import { useState, type ChangeEvent } from "react"

interface IProps{
   send2FACodeFunc: (email:string)=>void
}
const Auth = ({send2FACodeFunc}:IProps) => {
   const [email,setEmailState] = useState("")
   const [pass,setPass] = useState("")
   const [err,setErr] = useState("")
   const validateEmail = (email: string) =>email.includes("@") && email.includes(".")
   const dispatch = useAppDispatch()
   
   const onClick=()=>{
      validateEmail(email) && pass ? send2FACodeFunc(email) : setErr("Invalid data")
      dispatch(setEmail(email))
   }
return (
<div className={s.auth_block}>
   <header>
      <Logo/>
   </header>
   <h3 className={s.text}>Sign in to your account to continue</h3>
   <div className={s.inputs}>
      <div className={s.block_email}>
         <input 
            type="email" 
            placeholder="Email" 
            name="email" 
            value={email} 
            onChange={(e:ChangeEvent<HTMLInputElement>)=>setEmailState(e.target.value)} 
            autoComplete="on" 
            className={s.input_email}
         />
      </div>
      <div className={s.block_pass}>
         <input 
            type="password" 
            placeholder="Password" 
            name="pass" value={pass} 
            onChange={(e:ChangeEvent<HTMLInputElement>)=>setPass(e.target.value)} 
            className={s.input_pass}
         />
      </div>
   </div>
   <div className={`${s.error_text} ${!err&&s.hide}`}>{err}</div>
   <button className={validateEmail(email) && pass ? s.active : ""} onClick={onClick} disabled={validateEmail(email) && pass ? false : true}>Log in</button>
</div>
)}
export default Auth