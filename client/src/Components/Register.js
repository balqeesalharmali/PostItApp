import{userSchemaValidation} from "../Validations/UserValidation";
import { Container, FormGroup,Label,Input,Button,Row,Col,Form } from "reactstrap";
import{useForm} from "react-hook-form";
import{yupResolver} from "@hookform/resolvers/yup";
import {useSelector,useDispatch} from "react-redux";
import { useState } from "react";
import{Link} from "react-router-dom";
import { addUser ,deleteUser, registerUser} from "../Features/UserSlice";
import { useNavigate } from "react-router-dom";
const Register = () => {

const[name,setname] = useState("");
const[email,setemail] = useState("");
const[password,setepassword] = useState("");
const[confirmPassword,setconfirmPassword] = useState("");

const dispatch = useDispatch();
const navigate = useNavigate();


const {register,
  handleSubmit,
  formState:{errors},

}=useForm({
  resolver:yupResolver(userSchemaValidation) 
});

const onSubmitFunc = (data)=>{
  try{
    const userData={
      name:data.name,
      email:data.email,
      password:data.password,
    }
    dispatch(registerUser(userData));
  console.log('Form Data',data);
  alert('inserted successfully');
  navigate("/login");
  }
  catch(error){
    console.log("Error.")
  }
}





const userList = useSelector((state)=>state.users.value)
  return (
    <Container fluid>
      <Row className="formrow">
        <Col className="columndiv1">
        <Form className="div-form" onSubmit={handleSubmit(onSubmitFunc)}>
          <section className="form">
      <FormGroup className="form-group" >
        <Label>
          Name
        </Label>
    <input
      id="name"
      placeholder="Enter your name..."
      type="text"
      {...register("name",{onChange:(e)=>setname(e.target.value)})}
    />
    <p className="error">{errors.name?.message}</p>
  </FormGroup>
  <FormGroup>
    <Label>
          Email
        </Label>
    <input
      id="email"
       placeholder="Enter your email..."
      type="email"
      {...register("email",{onChange:(e)=>setemail(e.target.value)})}
    />
    <p className="error">{errors.email?.message}</p>
   </FormGroup>
  <FormGroup>
    <Label>
          Password
        </Label>
    <input
      id="password"
      placeholder="Enter your password..."
      type="password"
      {...register("password",{onChange:(e)=>setepassword(e.target.value)})}
    />
    <p className="error">{errors.password?.message}</p>
   </FormGroup>
  <FormGroup>
    <input
      id="confirmPassword"
      placeholder="Confirm your password..."
      type="password"
      {...register("confirmPassword",{onChange:(e)=>setconfirmPassword(e.target.value)})}
    />
    <p className="error">{errors.confirmPassword?.message}</p>
  </FormGroup>
  <Button className="button" color='primary'>
    Register
  </Button><br></br>

    </section>
    </Form>
    </Col>
    </Row>
    
    </Container>
  );
};

export default Register;
