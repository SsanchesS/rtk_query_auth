import s from "./Logo.module.sass"
const Logo = () => {
return (
<div className={s.logo}>
   <div className={s.img}><img src="logo.png" alt="logo" /></div>
   <div className={s.title}>Company</div>
</div>
)}
export default Logo