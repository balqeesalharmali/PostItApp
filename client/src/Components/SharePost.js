import { Button,Input, Form,Container,Row,Column,Col } from "reactstrap";
import { useSelector,useDispatch } from "react-redux";
import { useState } from "react";
import { useNavigate } from "react-router";
import { savePost } from "../Features/PostSlice";

const SharePosts = () => {
  const [postMsg,setpostMsg] = useState("");
  const navigate = useNavigate();
  const dispatch=useDispatch();
  const email = useSelector((state) => state.users.users.email);

  const handlePost = async()=>{
    if (!postMsg.trim()){
      alert("Post message is required!");
      return;
    }
    const postData = {
      postMsg:postMsg,
      email:email,
    };
    dispatch(savePost(postData));
    setpostMsg("");
  };

  return (
   <Container>
    <Row>
      <Col>
       <Input
      id="share"
      name="share"
      placeholder="Share your thoughts..."
      type="textarea"
      value={postMsg}
      onChange={(e)=>setpostMsg(e.target.value)}
    /><br></br>
    <Button onClick={()=>handlePost()}>PostIT</Button>
      </Col>
    </Row>
   </Container>
  );
};

export default SharePosts;
