import { getUser } from "../../../../actions/users";
import UserInfo from "./_components/userinfo";

const Page = async ({ params }) => {
  const resolved=await params
  const user = await getUser();
  
  return (
    <div>
      <UserInfo user={user} />
    </div>
  );
};

export default Page;
