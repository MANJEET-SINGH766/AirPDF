import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';

const page = async() => {
  const session=await auth();
  if(!session.user){
    redirect('/login');

  }
  if(!session.user.role){
    redirect('/select');
  }
  if(session.user.role==="SHOPKEEPER"){
    redirect('/dashboard/shopkeeper')
  }
  
    redirect('/dashboard/student')
  
}

export default page
