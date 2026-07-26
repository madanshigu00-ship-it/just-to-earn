import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Link2,
  BarChart3,
  User,
  Settings,
  KeyRound,
  ShieldCheck,
  LogOut,
  Menu,
  X,
  QrCode,
  CreditCard,
  Wallet,
  Users,
} from "lucide-react";

import { useState } from "react";
import { clsx } from "clsx";
import { useAuth } from "@/hooks/useAuth";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "@/components/Logo";


const userLinks = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/dashboard/links", label: "My Links", icon: Link2 },
  { to: "/dashboard/statistics", label: "Analytics", icon: BarChart3 },
  { to: "/dashboard/reports", label: "Reports", icon: BarChart3 },
  { to: "/dashboard/qr", label: "QR Codes", icon: QrCode },
  { to: "/dashboard/wallet", label: "Wallet", icon: Wallet },
  { to: "/dashboard/referrals", label: "Referral", icon: Users },
  { to: "/dashboard/profile", label: "Profile", icon: User },
  { to: "/dashboard/settings", label: "Settings", icon: Settings },
  { to: "/dashboard/api-keys", label: "API Keys", icon: KeyRound },
  { to: "/dashboard/billing", label: "Billing", icon: CreditCard },
];


const adminLinks=[
{
to:"/admin",
label:"Admin Panel",
icon:ShieldCheck,
end:true
}
];


export const DashboardLayout = ({admin=false}:{admin?:boolean})=>{

const {user,logout}=useAuth();
const navigate=useNavigate();

const [mobileOpen,setMobileOpen]=useState(false);

const links=admin ? adminLinks : userLinks;



const handleLogout=async()=>{

await logout();

toast.success("Logged out successfully");

navigate("/login", { replace: true });

};



const Navigation=()=>(
<nav className="flex flex-col gap-2">


{
links.map(({to,label,icon:Icon,end})=>(


<NavLink
key={to}
to={to}
end={end}

onClick={()=>setMobileOpen(false)}

className={({isActive})=>

clsx(

"group relative flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-300",

isActive

?
"bg-gradient-to-r from-purple-500/20 to-blue-500/20 text-white shadow-lg"

:

"text-white/60 hover:bg-white/5 hover:text-white"

)

}

>


{({isActive})=>(

<>

{
isActive &&

<motion.div

layoutId="active"

className="
absolute left-0 h-8 w-1 rounded-r-full
bg-gradient-to-b from-purple-400 to-blue-400
"

/>

}


<Icon 
size={19}
className="
group-hover:scale-110 transition
"
/>


<span>{label}</span>


</>

)}


</NavLink>


))
}



{
user?.role==="admin" && !admin &&

<NavLink

to="/admin"

className="
flex items-center gap-3 rounded-2xl
px-4 py-3 text-sm
text-white/60 hover:bg-white/5
"

>

<ShieldCheck size={19}/>

Admin Panel

</NavLink>


}


</nav>

);



return (

<div className="
flex min-h-screen
bg-[#050505]
text-white
">


{/* Desktop Sidebar */}

<aside

className="
hidden lg:flex
w-72
flex-col
border-r border-white/10
bg-white/[0.03]
backdrop-blur-xl
p-6
"

>



<div className="mb-10">


<Link 
to="/"
className="
flex items-center gap-3
"
>


<Logo />


<div>

<h1
className="
text-xl font-bold
bg-gradient-to-r
from-purple-400
to-blue-400
bg-clip-text
text-transparent
"
>
Just To Earn
</h1>


<p className="text-xs text-white/40">
URL Growth Platform
</p>


</div>


</Link>


</div>



<Navigation />



<div
className="
mt-auto
rounded-2xl
border border-white/10
bg-white/[0.04]
p-4
"

>


<p className="text-xs text-white/40">
Signed in as
</p>


<p className="
truncate
text-sm
font-semibold
mt-1
"
>

{user?.email}

</p>


<button

onClick={handleLogout}

className="
mt-4
flex w-full
items-center gap-3
rounded-xl
px-3 py-2
text-sm
text-red-400
hover:bg-red-500/10
transition
"

>


<LogOut size={18}/>

Logout


</button>


</div>



</aside>





{/* Mobile */}

<div
className="
fixed top-0 left-0 right-0
z-50
lg:hidden
flex items-center justify-between
border-b border-white/10
bg-black/80
backdrop-blur-xl
px-5 py-4
"
>


<div className="flex items-center gap-3">
  <Logo />

  <span className="font-bold text-lg">
    Just To Earn
  </span>
</div>

<button
onClick={()=>setMobileOpen(!mobileOpen)}
>

{
mobileOpen
?
<X/>
:
<Menu/>
}

</button>


</div>



<AnimatePresence>

{

mobileOpen &&

<motion.div

initial={{x:-300}}

animate={{x:0}}

exit={{x:-300}}

className="
fixed
top-16
left-0
bottom-0
z-40
w-72
bg-black
border-r border-white/10
p-6
lg:hidden
"

>


<Navigation/>


</motion.div>


}

</AnimatePresence>





<main

className="
flex-1
overflow-x-hidden
px-5
pt-24
lg:px-10
lg:pt-10
"

>


<Outlet/>


</main>



</div>

)

};