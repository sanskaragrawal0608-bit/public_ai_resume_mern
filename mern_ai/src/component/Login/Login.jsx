import React from 'react'
import styles from './Login.module.css'
import VpnKeyIcon from '@mui/icons-material/VpnKey';
import GoogleIcon from '@mui/icons-material/Google';
import { auth, provider } from '../../utils/firebase.jsx';
import { signInWithPopup } from 'firebase/auth';
import { useContext } from 'react';
import { AuthContext } from '../../utils/authContext.jsx';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const  {loggedIn,setLoggedIn, userInfo, setUserInfo}=useContext(AuthContext);
    const navigate = useNavigate();
    const handleLogin = async() => {
       try{
const result = await signInWithPopup(auth, provider);
const user = result.user;
const UserData = {
    name: user.displayName,
    email: user.email,
    photoURL: user.photoURL,
    // uid: user.uid
       }
       setLoggedIn(true);
       setUserInfo(UserData);
       localStorage.setItem('isLogin', true);
         localStorage.setItem('userInfo', JSON.stringify(UserData));
         navigate('/dashboard');
    }catch(error){
alert("Something went wrong during login");
console.log("Login Error:", error);
       }
    }
  return (
   <div className={styles.login}>
            <div className={styles.loginheader}>
                  
                <div className={styles.loginheadertitle}>
                    <h1>Login</h1>
                    <VpnKeyIcon/>
                    
                    </div>
                    <div className={styles.googlebtn} onClick={handleLogin}> <GoogleIcon sx={{fontSize:20, color:"red"}}/> Sign in with Google</div>
               
                    </div>
                    </div>
  )      
}

export default Login
