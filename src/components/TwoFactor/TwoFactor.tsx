import { useEffect, useRef, useState } from "react"
import Logo from "../ui/Logo/Logo"
import s from "./TwoFactor.module.sass"
import { useAppSelector } from "../../hooks/redux"

interface IProps{
   setPage2: (value:boolean)=>void,
   send2FACodeFunc: (email:string)=>void
   code:number,
   time:number
}
const TwoFactor = ({setPage2,send2FACodeFunc,code,time}:IProps) => {
   const inputsRef = useRef<HTMLInputElement[]>([])
   const [buttonText, setButtonText] = useState("Continue")
   const [buttonActive, setButtonActive] = useState(false)
   const [err,setErr] = useState("")
   const [secondsLeft, setSecondsLeft] = useState(Math.max(0, Math.floor((time - Date.now())/1000)))
   const email = useAppSelector(state=>state.emailReducer.email)

   useEffect(()=>{
      const interval = setInterval(()=>{
         const left = Math.max(0, Math.floor((time - Date.now())/1000))
         setSecondsLeft(left)
         if(left <= 0){
            setButtonText("Get new")
            setButtonActive(true)
         }
      },1000)
      return () => clearInterval(interval)
   },[time])

   const goNext = (index: number, value: string)=>{
      setErr("")
      const val = value.slice(-1)
      if (val && index < inputsRef.current.length - 1) {
         inputsRef.current[index + 1].focus()
      }
      if(index === inputsRef.current.length-1){
         const fullCode = inputsRef.current.map(input => input.value).join("")
         fullCode.length === 6 && secondsLeft > 0 ? setButtonActive(true) : setButtonActive(false)
      }
   }

   const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
      if (e.key === "Backspace" && !inputsRef.current[index].value && index > 0) {
         inputsRef.current[index - 1].focus()
      }
   }

   const onClick=()=>{
      if(secondsLeft <= 0){
         alert("Срок действия кода истек! Пожалуйста, получите новый.")
         return
      }
      if(buttonText === "Get new"){
         send2FACodeFunc(email)
         return
      }
      const fullCode = inputsRef.current.map(input => input.value).join("")
      code === Number(fullCode) ? alert("Код верен!") : setErr("Invalid data")
      inputsRef.current[inputsRef.current.length-1].focus()
   }
return (
<div className={s.TwoFactor_block}>
   <header>
      <div className={s.img} onClick={()=>setPage2(false)}><img src="back.png" alt="back" /></div>
      <Logo/>
   </header>
   <h3 className={s.text}>Two-Factor Authentication</h3>
   <p>Enter the 6-digit code from the Google Authenticator app</p>
   <div className={`${s.inputs} ${err&&s.error}`}>
      {[...Array(6)].map((_, index) => (
          <input
            key={index}
            type="text"
            name={`number`}
            maxLength={1}
            inputMode="numeric"
            ref={el=>{inputsRef.current[index] = el!}}
            onChange={(e) => goNext(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
          />
        ))}
   </div>
   <div className={`${s.error_text} ${!err&&s.hide}`}>{err}</div>
   <button className={buttonActive ? s.active : ""} disabled={buttonActive ? false : true} onClick={onClick}>{buttonText}</button>
</div>
)}
export default TwoFactor