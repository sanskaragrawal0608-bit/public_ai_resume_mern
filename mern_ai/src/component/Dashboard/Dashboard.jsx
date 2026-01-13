import React from 'react';
import styles from './Dashboard.module.css';
import profileimg from '../../assets/avatar.jpg';
import CreditScoreIcon from '@mui/icons-material/CreditScore';
import Skeleton from '@mui/material/Skeleton';
import withAuthHOC from '../../utils/HOC/withAuthHOC';
const Dashboard = () => { 
    return (
       <div className={styles.dashboard}>
        <div className={styles.dashboardleft}>
        <div className={styles.dashboardheader}>
            <div className={styles.dashboardheadertitle}>Smart Resume Screening</div>
                <div className={styles.dashboardheaderlargetitle}>Resume Match Score</div>
                <div className={styles.alertinfo}>
                    <div>Important Istruction:</div>
<div className={styles.dashboardinstruction}>
    <div> Please paste the Job Description in the job description field before Submitting.</div>
    <div>Only PDF Format (.pdf) esumes are Accepted.</div>
</div>
                </div>
                <div className={styles.DashboardUploadResume}>
                    <div className={styles.DashboardResumeBlock}>
                        Upload Your Resume
                        </div>
                        <div className={styles.DashboardInputField}>
    <label 
        htmlFor='inputField' 
        className={styles.anylzebtn}
    >
        Upload Resume
    </label>

    <input 
        type='file' 
        accept=".pdf" 
        id='inputField' 
        style={{ display: 'none' }} 
    />
</div>

                </div>
                <div className={styles.jobDesc}>
                    <textarea className={styles.textArea} placeholder='Paste Job Description Here' rows={10} cols={50}/>
                     <div className={styles.analyzebtn}>Analyze</div>
                </div>
               
            </div>
            </div>
            <div className={styles.DashboardRight}>
<div className={styles.DashboardRightTopCard}>
    <div>Analyze With AI</div>
<img src={profileimg} className={styles.profileImg} alt="profile" />
<div>Coding Hunger</div>
            </div>


            
{/* <div className={styles.DashboardRightTopCard}>
    <div>Result</div>
<div style={{display:'flex',justifyContent: 'center', alignItems: 'center',gap:20 }}>
<h1>75%</h1>
<CreditScoreIcon sx={{fontSize:22}}/>
</div>


<div className={styles.feedback}>
    <h3>Feedback</h3>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
        velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
        occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.</p>
</div>
            
    </div> */}
    <Skeleton variant="rectangular" sx={{borderRadius: "20px"}} width={280} height={280}/>
            </div>

            </div>
    )
}
export default withAuthHOC(Dashboard);
