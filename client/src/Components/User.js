import user from "../Images/user.png";
import { useSelector } from "react-redux";
import Location from "./Location";
const User = () => {
  const user = useSelector((state) => state.users.users);
  const picURL = "http://localhost:3001/uploads/" + user.ProfilePic;


  return (
    <div>
      <img src={picURL} className="userImage"></img>
      <div>
        <b>{user.name}</b><br/>
        {user.email}<br/>
        <Location/>
        
      </div>
    </div>
  );
};

export default User;
