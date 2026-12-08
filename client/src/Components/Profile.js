import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect ,useState} from "react";
import {Form,FormGroup,Input,Label,Button,Container,Row,Col} from "reactstrap";
import User from "./User";
import { updateUserProfile } from "../Features/UserSlice";
const Profile = () => {
  const user =useSelector((state)=>state.users.users);
    const navigate = useNavigate();
    const dispatch=useDispatch();

    const[userName,setuserName] = useState("");
    const[pwd,setpwd] = useState("");
    const[confirmPassword,setconfirmPassword] = useState("");
    const[ProfilePic,setProfilePic] = useState(null);

  
  useEffect(() => {
    if (user) {
      setuserName(user.name || "");
      setpwd("");
      setconfirmPassword("");
    }
  }, [user]);

   const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setProfilePic(file);
    }
  };

  const handleUpdate= async (event)=>{
    event.preventDefault();

    if(!user){
        alert("please login again");
        return;
      }
    if (pwd && pwd !== confirmPassword){
        alert("password do not match");
        return;
      }
    try{
      let imageData = null;
      if (ProfilePic) {
      imageData = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(ProfilePic);
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
      });
    }
    const userData = {
          email: user.email, 
          name: userName, 
          password: pwd, 
          ProfilePic: imageData,

    };
    await dispatch(updateUserProfile(userData)).unwrap();
    alert("Profile Updated Successfully.");
    navigate("/profile");
  }catch(error){
    console.error("Profile update error:", error);
    alert(error || "Unable to update profile");
  }
  };

  if (!user) {
    return <p>Please login to view your profile.</p>;
  }

      


  return (
    <Container>
      <h1>Profile</h1>
      <Row>
        <Col md={2}>
        <User/>
        </Col>
          <Col md={4}>
          <h5>Update Profile </h5>
          <Form onSubmit={handleUpdate}>
            <FormGroup>
              <Label>Profile Picture</Label>
            <input 
            type="file"
             name="ProfilePic"
             accept="image/*"
              onChange={handleFileChange}/>
            </FormGroup>

            <FormGroup>
               <Label>
                Name
              </Label>
          <input
            id="name"
            type="text"
            value={userName}
            onChange={(e)=>setuserName(e.target.value)}
          />
          </FormGroup>



          <FormGroup>
          <Label>
                Password
              </Label>
          <input
            id="password"
            type="password"
            value={pwd}
            onChange={(e)=>setpwd(e.target.value)}
          />
        </FormGroup>


        <FormGroup>
         <Label>
                Confirm Password
              </Label>
          <input
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e)=>setconfirmPassword(e.target.value)}
          />
        </FormGroup>

        
              <Button color="primary" className="button">
                Update Profile
              </Button>
          </Form>
        </Col>
       </Row>
  </Container>
    
    
    
  );
};

export default Profile;
