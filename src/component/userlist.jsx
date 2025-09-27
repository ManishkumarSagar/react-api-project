import '../css/userlist.css';
import axios from 'axios';
import { useState,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
const Userlist= ()=>{
    const navigate= useNavigate();
    const [userdata,setuserdata]= useState('');
    const getuserlist= ()=>{
        axios.get("http://localhost:9898/user/userlist").then((response)=>{
            console.log(response.data.message)
            setuserdata(response.data.message)
        });
    };
    
    const handledelete= (id)=>{
        axios.delete("http://localhost:9898/user/userdelete/"+id).then((response)=>{
            getuserlist()
            console.log(response)
        })
    }

    const handleEdit= (id)=>{
        navigate('/update/'+id)
    }
    useEffect(()=>{
        getuserlist();
    },[]);

    return(
        <>
        <h2>HTML Table</h2>
        <table id="regtble">
            <tr class="regtr">
                <th class="regth">ID</th>
                <th class="regth">Firstname</th>
                <th class="regth">Lastname</th>
                <th class="regth">Email</th>
                <th class="regth">Password</th>
                <th class="regth">Actions</th>
            </tr>
        {userdata && userdata.map((users)=>(
            <tr class="regtr">
                <td class="regtd">{users._id}</td>
                <td class="regtd">{users.firstname}</td>
                <td class="regtd">{users.lastname}</td>
                <td class="regtd">{users.email}</td>
                <td class="regtd">{users.password}</td>
                <td class="regtd">
                    <input type="button" value="Delete" onClick={()=>{handledelete(users._id)}}/>
                    <input type="button" value="Edit" onClick={()=>{handleEdit(users._id)}}/>
                </td>
            </tr>
        ))};
            
        </table>

        </>
    )
}
export default Userlist;