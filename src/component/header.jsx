import '../css/header.css';
import { useNavigate } from 'react-router-dom';
const Header= ()=>{
    const firstname= localStorage.getItem('firstname');
    const navigate= useNavigate();
    const handledelete= ()=>{
        localStorage.clear()
        navigate('/login')
    }
    return(
        <>
        <div id="navbar-parent">
            <div id="logo">Uncodemy.com</div>
            <ul class="nav-links">
                <input type="checkbox" id="checkbox-toggle"/>
                <label for="checkbox-toggle" class="hamburger">&#9776;</label>
                <div class="menu">
                    <li><a onClick={()=>{navigate('/')}}>Home</a></li>
                {!firstname &&
                <>
                    <li><a onClick={()=>{navigate('/regform')}}>Regform</a></li>
                    <li><a onClick={()=>{navigate('/login')}}>Login</a></li>
                </>
                }
                {firstname &&
                <>
                    <li><a onClick={()=>{navigate('/userpage')}}>Userlist</a></li>
                    <li><a onClick={()=>{handledelete()}}>Logout({firstname})</a></li>
                    <li><a onClick={()=>{navigate('/profilepage')}}>Profile</a></li>
                </>
                }
                </div>
            </ul>
            </div>
        </>
    )
}
export default Header;