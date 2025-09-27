import '../css/profile.css';
import axios from 'axios';
import { useState,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
const Usersprofile= ()=>{
  const navigate= useNavigate();
  let myuserid= localStorage.getItem('usersid')
  const [firstname,setfirstname]= useState('')
  const [lastname,setlastname]= useState('')
  const [email,setemail]= useState('')
  const [password,setpassword]= useState('')

  const getuserdata= ()=>{
    axios.get("http://localhost:9898/user/singleuserlist/"+myuserid).then((response)=>{
      setfirstname(response.data.message.firstname)
      setlastname(response.data.message.lastname)
      setemail(response.data.message.email)
      setpassword(response.data.message.password)
    })
  }  

  useEffect(()=>{
    getuserdata()
  },[]);

  const clickme= ()=>{
    alert('are you sure for logout')
    localStorage.clear();
    navigate('/login')
  }

  return(
    <>
    <div id="profilegdiv">
      {/* image url */}
      <div class="imgdiv">
        <img src="/images/img4.jpg" alt="my new image" class="insideimg"/>
      </div>
      <div class="profilediv">
        <input type="text" placeholder="firstname" value={firstname}/>
        <input type="text" placeholder="lastname" value={lastname}/>
        <input type="text" placeholder="email" value={email}/>
        <input type="text" placeholder="password" value={password}/>
      </div>
      <div class="detailsdiv">
        <div>
          <h3>123</h3>
          <p>posts</p>
        </div>
        <div>
          <h3>400</h3>
          <p>followers</p>
        </div>
        <div>
          <h3>100</h3>
          <p>following</p>
        </div>
      </div>
      <div class="probtns">
        <button>Edit Profile</button>
        <button><a onClick={()=>{clickme()}}>Logout</a></button>
      </div>
    </div>
    </>
  )
}
export default Usersprofile;
