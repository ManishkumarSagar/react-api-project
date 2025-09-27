import '../css/regform.css';
import {useState,useEffect} from 'react';
import { useNavigate,useLocation,useParams } from 'react-router-dom';
import axios from 'axios';
const Regform= ()=>{
    const navigate= useNavigate();
    const [form_name,setformname]= useState('Register Form');
    const [button_name,setbuttonname]= useState('Submit');
    const [form_message,setformmessage]= useState('');
    const [firstname,setfirstname]= useState('');
    const [lastname,setlastname]= useState('');
    const [mobileno,setmobileno]= useState('');
    const [email,setemail]= useState('');
    const [password,setpassword]= useState('');

    useEffect(()=>{
        if(url[1]== "login"){
        setformname('Login Form')
        setbuttonname("Login")
        setfirstname('mmmmm')
        setlastname('nnnnnn')
        setmobileno('1231231230')
    };
        if(url[1]== 'update'){
            setformname('Update Form')
            setbuttonname("Update")
            getsinglelist()
        }

    let myid= localStorage.getItem('id')
        if(url[1]== 'login'){
            if(myid){
        axios.get('http://localhost:9898/user/singleuserlist/'+myid).then((response)=>{
            setemail(response.data.message.email)
            setpassword(response.data.message.password)
        })
        }
    }
    },[]);

    const params= useParams();
    console.log(params.id)

    const location= useLocation();
    const url= location.pathname.split('/');
    console.log(url[1])
    
    const handlefirstname= (event)=>{
        setfirstname(event.target.value)
    };
    const handlelastname= (event)=>{
        setlastname(event.target.value)
    };
    const handlemobileno= (event)=>{
        setmobileno(event.target.value)
    };
    const handleemail= (event)=>{
        setemail(event.target.value)
    };
    const handlepassword= (event)=>{
        setpassword(event.target.value)
    };

    const getsinglelist= ()=>{
        axios.get("http://localhost:9898/user/singleuserlist/"+params.id).then((response)=>{
            console.log(response.data.message)
            setfirstname(response.data.message.firstname)
            setlastname(response.data.message.lastname)
            setmobileno(response.data.message.mobileno)
            setemail(response.data.message.email)
            setpassword(response.data.message.password)
        })
    };
        
    

    const handleSubmit= (event)=>{
        event.preventDefault();
        if(firstname== ""){
            setformmessage('Plz fill firstname input')
        }else
        if(lastname== ""){
            setformmessage("Plz fill lastname input")
        }else
        if(mobileno== ""){
            setformmessage("Plz fill mobileno input")
        }else
        if(email== ""){
            setformmessage("Plz fill email input")
        }else
        if(password== ""){
            setformmessage('Plz fill password input')
        }else{
            if(url[1]== 'login'){
            let logindata= {email:email,password:password};
            axios.post('http://localhost:9898/user/login',logindata).then((response)=>{
                console.log(response.data.message)
                if(response.data.message== 'email not found'){
                    setformmessage('either email or password is incorrect')
                }else
                if(response.data.message== 'password is not correct'){
                    setformmessage('either email or password is incorrect')
                }else{
                    localStorage.setItem('usersid',response.data.message._id)
                    localStorage.setItem('firstname',response.data.message.firstname)
                    localStorage.setItem('email',response.data.message.email)
                navigate('/profilepage')
                }
            })
        }else
        if(url[1]== 'update'){
            let updatedata= {firstname:firstname,lastname:lastname,mobileno:mobileno,email:email,
                password:password
            }
            axios.put("http://localhost:9898/user/userupdate/"+params.id,updatedata).then((response)=>{
                console.log(response.data.message)
                setformmessage("Data Updated Successfully")
            })
        }else{
        console.log(firstname,lastname,mobileno,email,password);
        let listdata= {firstname:firstname,lastname:lastname,email:email,mobileno:mobileno,password:password};
        axios.post("http://localhost:9898/user/registration",listdata).then((response)=>{
            console.log(response.data.message);
            setformmessage("Data Sent Successfully")
            localStorage.setItem('id',response.data.message._id)
            localStorage.setItem('email',response.data.message.email)
            localStorage.setItem('password',response.data.message.password)
        })
        navigate('/login');
        }
        }
    };
    
    return(
        <>
        <form>
        <div id="whole-container">
            <div>{form_message}</div>
            <div class="rghead"><h2>{form_name}</h2></div>
            <div class="small-container">
                <table class="mini-container">
            {button_name != 'Login' &&
                <>
                    <tr>
                        <td class="first">
                            Firstname :
                        </td>
                        <td>
                            <input type="text" placeholder="firstname" value={firstname} onChange={handlefirstname} class="first"/>
                        </td>
                    </tr>
                    <tr>
                        <td class="first">
                            Lastname :
                        </td>
                        <td>
                            <input type="text" placeholder="lastname" value={lastname} onChange={handlelastname} class="first"/>
                        </td>
                    </tr>
                    <tr>
                        <td class="first">
                            Mobileno :
                        </td>
                        <td>
                            <input type="text" placeholder="+91" value={mobileno} onChange={handlemobileno} class="first3"/>
                        </td>
                    </tr>
                </>
            }
                    <tr>
                        <td class="first">
                            Email ID:
                        </td>
                        <td>
                            <input type="text" placeholder="mail@gmail.com" value={email} onChange={handleemail} class="first4"/>
                        </td>
                    </tr>
                    <tr>
                        <td class="first">
                            Password :
                        </td>
                        <td>
                            <input type="text" placeholder="000111" value={password} onChange={handlepassword} class="first5"/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <button class="regbutt" onClick={handleSubmit}>{button_name}</button>
                        </td>
                    </tr>
                </table>
            </div>
        </div>
        </form>
        </>
    )
}
export default Regform;