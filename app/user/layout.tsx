import Link from "next/link";
import { requireUser } from "@/lib/userauth";
import Navbar from "@/components/navbar";
export default  async function Userlayout({
  children,
}:{
  children:React.ReactNode;
}){
    const session= await requireUser();  
  return(
    <div>
       <Navbar role="user" />
         

        <main>{children}</main>
       </div>
  );
}

