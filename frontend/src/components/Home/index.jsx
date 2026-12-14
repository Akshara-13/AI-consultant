import {Link} from 'react-router-dom'

import Header from "../Header"

import './index.css'

const Home=()=>{
    return(
        <div className="home-container">
            <Header/>
            <div className="home-card">
                <h1 className="home-heading"> Generate helpful replies<br/> instantly</h1>
                <p className="home-paragraph"> Edit and prove before sending</p>
                <Link to='/chart'>
                <button className='home-button'>Start</button>
                </Link>
            </div>
        </div>
    )
}
export default Home