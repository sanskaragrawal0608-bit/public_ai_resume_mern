import React from 'react';
import styles from './Admin.module.css';
import Skeleton from '@mui/material/Skeleton';
import withAuthHOC from '../../utils/HOC/withAuthHOC';
const Admin = () => {
    return (
        <div className={styles.admin}>
            <div className={styles.adminheader}>
                  <Skeleton variant="rectangular" sx={{borderRadius: "20px"}} width={280} height={280}/>
                <div className={styles.adminheadertitle}>
               <h2>Coding Hunger</h2>
               <p style={{color:"blue"}}>mashhood@gmail.com</p>
               <h3>Score: 70%</h3>
                <p> Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat.</p>
        <p>Dated : 2025-11-18</p>
                   </div>

  <div className={styles.adminheadertitle}>
               <h2>Coding Hunger</h2>
               <p style={{color:"blue"}}>mashhood@gmail.com</p>
               <h3>Score: 70%</h3>
                <p> Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat.</p>
        <p>Dated : 2025-11-18</p>
                   </div>




                     <div className={styles.adminheadertitle}>
               <h2>Coding Hunger</h2>
               <p style={{color:"blue"}}>mashhood@gmail.com</p>
               <h3>Score: 70%</h3>
                <p> Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat.</p>
        <p>Dated : 2025-11-18</p>
                   </div>



                     <div className={styles.adminheadertitle}>
               <h2>Coding Hunger</h2>
               <p style={{color:"blue"}}>mashhood@gmail.com</p>
               <h3>Score: 70%</h3>
                <p> Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat.</p>
        <p>Dated : 2025-11-18</p>
                   </div>




                     <div className={styles.adminheadertitle}>
               <h2>Coding Hunger</h2>
               <p style={{color:"blue"}}>mashhood@gmail.com</p>
               <h3>Score: 70%</h3>
                <p> Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat.</p>
        <p>Dated : 2025-11-18</p>
                   </div>


                   </div>
                   </div>
    )
}
export default withAuthHOC(Admin);