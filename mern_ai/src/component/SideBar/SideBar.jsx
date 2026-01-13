import React from 'react'
import styles from './SideBar.module.css';
import ArticleIcon from '@mui/icons-material/Article';
import DashboardIcon from '@mui/icons-material/Dashboard';
import HistoryIcon from '@mui/icons-material/History';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import LogoutIcon from '@mui/icons-material/Logout';
import { Link,useLocation } from 'react-router-dom';

const SideBar = () => {
    const location = useLocation();
    console.log(location);
    return (
       <div className={styles.sideBar}>
        <div className= {styles.SideBaricon}>
             <ArticleIcon sx={{ fontSize: 54, marginBottom: 2 }} />
                <div className={styles.sideBarTopContent}>Resume Screening</div>
        </div>
      <div className={styles.sideBarOptionsBlock}>
<Link to ={'/dashboard'} className={[styles.sideBarOption,location.pathname === '/dashboard' ? styles.selectedOption :null].join(' ')}>
    <DashboardIcon sx={{fontSize:20}}/>
    <div>Dashboard</div>
    </Link> 

    <Link to ={'/history'} className={[styles.sideBarOption,location.pathname === '/history' ? styles.selectedOption :null].join(' ')}>
    <HistoryIcon sx={{fontSize:20}}/>
    <div>History</div>
    </Link>

    <Link to ={'/admin'} className={[styles.sideBarOption,location.pathname === '/admin' ? styles.selectedOption :null].join(' ')}>
    <AdminPanelSettingsIcon sx={{fontSize:20}}/>
    <div>Admin</div>
    </Link>

    <Link to ={'/logout'} className={styles.sideBarOption}>
    <LogoutIcon sx={{fontSize:20}}/>
    <div>Logout</div>
    </Link>

        </div>
       </div>
    )
}
export default  SideBar