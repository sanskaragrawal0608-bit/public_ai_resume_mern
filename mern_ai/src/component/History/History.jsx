import React from 'react';
import styles from './History.module.css';
import Skeleton from '@mui/material/Skeleton';
import withAuthHOC from '../../utils/HOC/withAuthHOC';
const History = () => {
    return (
        <div className={styles.history}>
            <div className={styles.historyheader}>
                  <Skeleton variant="rectangular" sx={{borderRadius: "20px"}} width={280} height={280}/>
                <div className={styles.historyheadertitle}>
                   <div className={styles.historyheadertext}>80%</div>
                   <h2>Frontend Developer</h2>
                   <p>Resume Name: Resume.pdf</p>
                   <p> Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat.</p>
        <p>Dated : 2025-11-18</p>
                </div>


      <div className={styles.historyheadertitle}>
                   <div className={styles.historyheadertext}>80%</div>
                   <h2>Frontend Developer</h2>
                   <p>Resume Name: Resume.pdf</p>
                   <p> Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat.</p>
        <p>Dated : 2025-11-18</p>
                </div>


      <div className={styles.historyheadertitle}>
                   <div className={styles.historyheadertext}>80%</div>
                   <h2>Frontend Developer</h2>
                   <p>Resume Name: Resume.pdf</p>
                   <p> Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat.</p>
        <p>Dated : 2025-11-18</p>
                </div>




                      <div className={styles.historyheadertitle}>
                   <div className={styles.historyheadertext}>80%</div>
                   <h2>Frontend Developer</h2>
                   <p>Resume Name: Resume.pdf</p>
                   <p> Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat.</p>
        <p>Dated : 2025-11-18</p>
                </div>





                      <div className={styles.historyheadertitle}>
                   <div className={styles.historyheadertext}>80%</div>
                   <h2>Frontend Developer</h2>
                   <p>Resume Name: Resume.pdf</p>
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
export default withAuthHOC(History);