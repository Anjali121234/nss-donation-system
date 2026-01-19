import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export async function requireAdmin(){
    const session= await getServerSession(authOptions);
    if (!session) {
      console.log("session not created");
    redirect("/login");
    
  }

  if (session.user?.role !== "admin") {
console.log("session role is nto admin")
    redirect("/login"); 
  }
return session;
}