import "./App.css";
import Header from "./Components/Header";
import Home from "./Components/Home";
import Footer from "./Components/Footer";
import Login from "./Components/Login";
import Profile from "./Components/Profile";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container,Row, Column, Form } from "reactstrap";
import{BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import Register from "./Components/Register";
import {  Navigate } from "react-router-dom";
//conditional rendering
import { useSelector } from "react-redux";
const App = () => {
 
    const email = useSelector((state) => state.users.users.email);
  return (
    <>
    <Container>
      <Router>
      <Row>        
        {email ?(<>
          <Header/>
        </>):null}
          
      </Row>
      
      <Row className="main">
          <Routes>
            <Route path='/' element={email ?<Home/>:<Navigate to="/login"/>}></Route>
            <Route path='/login' element={<Login/>}></Route>
            <Route path='/profile' element={<Profile/>}></Route>
            <Route path='/register' element={<Register/>}></Route>
          </Routes>
      </Row>
      
      <Row>        
        {email ?(<>
          <Footer/>
        </>):null}
          
      </Row>
      </Router>
    </Container>
      
    </>
  );
};

export default App;
