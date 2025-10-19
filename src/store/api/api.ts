import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react"
import emailjs from "@emailjs/browser"

export const api = createApi({
   reducerPath: "api",
   tagTypes: ["User"],
   baseQuery: fetchBaseQuery({
      baseUrl: "/"
   }),
   endpoints: build=>({
      send2FACode:build.mutation<{code:number,time:number},string>({
         queryFn: async(email)=>{
            try {
               const code = Number(Math.floor(100000 + Math.random() * 900000).toString())
               const now = new Date()
               now.setMinutes(now.getMinutes() + 15)

               const res = await emailjs.send(
               "service_gi10gcj", 
               "template_n13utvj", 
               {email: email, 
               time: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), 
               code: code},
               "LupQvxh4Z5yPf21p1"
               )
               return {data:{code,time:now.getTime()}}
            } catch (err:any) {
               return { error: { status: 500, data: err.text || "Ошибка отправки письма" } }
            }
         }
      })
   })
})