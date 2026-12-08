import { Container, Nav,NavItem,NavLink,Navbar } from "reactstrap";
import { Link, useNavigate } from "react-router-dom";
import logo from "../Images/logo-t.png";
import { useDispatch } from "react-redux";
import { logout } from "../Features/UserSlice";
const Header = () => {
  const dispatch=useDispatch();
  const navigate=useNavigate();

  const handleLogout = async()=>{
    dispatch(logout());

    await new Promise((resolve)=>setTimeout(resolve,100));
    navigate("/");
  };

  return (

    <Container>
        
          <Navbar className="header">
            <Nav>
              <NavItem>
                <Link to='/' className="nav-link a">
                  <img src={logo} ></img>
                </Link>
              </NavItem>


              <NavItem>
                <Link to='/' className="nav-link a">
                  Home
                </Link>
              </NavItem>

              <NavItem>
                <Link to='/profile' className="nav-link a">
                  Profile
                </Link>
              </NavItem>

              <NavItem>
                <NavLink href='#'>
                  <Link onClick={handleLogout}>
                  Logout</Link>
                </NavLink>
              </NavItem>
            </Nav>
          </Navbar>
   
    </Container>


  );
};

export default Header;
