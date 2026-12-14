import {Link} from 'react-router-dom'

import './index.css'

const Header=()=>{
    return(
        <nav className='nav-container'>
           <Link to='/' style={{textDecoration:"none"}}>
           <h1 className='nav-heading'>AI Tech Consultant</h1>
           </Link> 
        <div className='nav-card'>
            <Link to='/chart' style={{textDecoration:"none"}}>
            <p className='nav-paragraph'>Chat</p>
            </Link>
            
        </div>
        </nav>

    )
}
export default Header