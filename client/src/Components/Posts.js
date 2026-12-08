import { useSelector,useDispatch } from "react-redux";
import { Link,useNavigate } from "react-router-dom";
import { useEffect,useState } from "react";
import { getPosts,deletePost } from "../Features/PostSlice";
import { Table ,Button} from "reactstrap";
import moment from "moment";
const Posts = () => {
  const posts=useSelector((state)=>state.posts.posts);
  const email=useSelector((state)=>state.users.users.email);
  const userId=useSelector((state)=>state.users.users._id);
  const navigate=useNavigate();
  const dispatch=useDispatch();
  useEffect(()=>{
    dispatch(getPosts());
    
  },[]);

  const handleDeletePost = (postId) => {
    dispatch(deletePost(postId));
  };


  
  
  return (
    <div className="postsContainer">
      <h1>Display Posts</h1>
      <Table>
        <thead></thead>
        <tbody>
          {posts.map((post)=>(
            <tr key={post._id}>
              <td>{post.email}</td>
              <td>
                <p>{moment(post.createdAt).fromNow()}</p>
                {post.postMsg}
              </td>
              <td>
                {email === post.email && (
                <Button onClick={() => handleDeletePost(post._id)}>
                  Delete
                </Button>
                )}
              </td>

            </tr>
          ))}
        </tbody>
      </Table>
    </div> /* End of posts */
  );
};

export default Posts;
