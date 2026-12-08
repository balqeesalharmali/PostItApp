import { Container, FormGroup,Label,Input,Button } from "reactstrap";
import logo from "../Images/logo-t.png";
import{Link} from "react-router-dom";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../Features/UserSlice";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
const Login = () => {
  const[password,setpassword] = useState("");
  const[email,setemail] = useState("");
  const dispatch=useDispatch();
  const Navigate=useNavigate()

  const user = useSelector((state)=>state.users.user);
  const isSuccess = useSelector((state)=>state.users.isSuccess);
  const isError = useSelector((state)=>state.users.isError);

  useEffect(()=>{
    if(isError){
      Navigate("/login");
    }
    if(isSuccess){
      Navigate("/");
    }else{
      Navigate("/login");
    }
    
  },[user,isError,isSuccess]);

  const handleLogin=()=>{
     try{
    const userData={
      email:email,
      password:password,
    }
    dispatch(login(userData));
  }catch(error){
    console.log(error);
  }
  }
  return (
    <Container>
      <img src={logo}></img>
      <FormGroup className="login-form input">
    <Label>
      Email
    </Label>
    <Input
      id="email"
      name="email"
      type="email"
      onChange={(e)=>setemail(e.target.value)}
    />
  </FormGroup>
  <FormGroup>
    <Label>
      Password
    </Label>
    <Input
      id="password"
      name="password"
      type="password"
      onChange={(e)=>setpassword(e.target.value)}
    />
  
  <Button onClick={()=>handleLogin()}>
    Login
  </Button><br></br>
  <p className="smalltext">No account?<Link to='register'>
  Sign up here
  </Link></p>
  </FormGroup>
    </Container>

  );
};

export default Login;
