import logo from './logo.svg';
import './App.css';
//import Header from './component/header';
//import Regform from './component/regform';
//import Footer from './component/footer';
import Homepage from './pages/homepage';
import Regformpage from './pages/regformpage';
import Userlistpage from './pages/userlistpage';
import Loginpage from './pages/loginpage';
import Profilepage from './pages/profilepage';
import { BrowserRouter, Routes,Route } from 'react-router-dom';

function App() {
  return (
    <>
    {/* {<Homepage/>} */}
    {/* {<Header/>}
    {<Regform/>}
    {<Footer/>} */}
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Homepage/>}/>
        <Route path='/regform' element={<Regformpage/>}/>
        <Route path='/update/:id' element={<Regformpage/>}/>
        <Route path='/userpage' element={<Userlistpage/>}/>
        <Route path='/login' element={<Loginpage/>}/>
        <Route path='/profilepage' element={<Profilepage/>}/>
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
