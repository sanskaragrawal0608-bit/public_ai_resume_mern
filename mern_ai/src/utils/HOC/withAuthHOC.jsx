import React, { useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../authContext';   // CORRECT PATH

const withAuthHOC = (WrappedComponent) => {
  return (props) => {
   
    const navigate = useNavigate();
     const { setLoggedIn } = useContext(AuthContext);

    useEffect(() => {
      const isLogin = localStorage.getItem('isLogin');
      if (!isLogin) {
        setLoggedIn(false);
        navigate('/');
        return;
      }
    }, [navigate]);

    return <WrappedComponent {...props} />;
  };
};

export default withAuthHOC;


// //import React, {useEffect,useContext} from 'react'
// import { useNavigate } from 'react-router-dom'
// import { AuthContext } from './utils/AuthContext';   


// const withAuthHOC = (WrappedComponent) => {
//     const{setLoggedIn}= useContext(AuthContext);
//     return (props) => {
//         const navigate = useNavigate();

//         useEffect(() => {
//             const isLogin = localStorage.getItem('isLogin');
//             if (!isLogin) {
//                 setLoggedIn(false);
//                 navigate('/');
//                 return;
//             }
//         },[])

//         return <WrappedComponent {...props} />;
//     }

    
// }

// export default withAuthHOC;