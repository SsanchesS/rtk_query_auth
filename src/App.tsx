import { useState } from "react"
import s from "./App.module.sass"
import Auth from "./components/Auth/Auth"
import TwoFactor from "./components/TwoFactor/TwoFactor"
import {api} from "./store/api/api"

function App() {
  const [page2, setPage2] = useState(false)
  const [code, setCode] = useState(0);
  const [time, setTime] = useState(0);
  const [send2FACode] = api.useSend2FACodeMutation()
  const send2FACodeFunc=async(email:string)=>{
    try {
      const {code,time} = await send2FACode(email="ignatov.sascha2014@yandex.ru").unwrap()
      setCode(code)
      setTime(time)
      setPage2(true)
    } catch (err:any) {
      console.error("EmailJS error:", err);
      alert(`Ошибка при отправке кода: ${err}`)
    }
  }
return (
<div className={s.center}>
  {page2 ? <TwoFactor setPage2={setPage2} code={code} time={time} send2FACodeFunc={send2FACodeFunc}/> : <Auth send2FACodeFunc={send2FACodeFunc}/>}
</div>
)}
export default App