import React from 'react'
import{Link} from 'react-router-dom'
import './css/HeadFoot.css'
const Header = () => {
    return (
        <div className='header'>
            <div className='logo-cont'>
                <img src="https://www.shutterstock.com/shutterstock/photos/413744626/display_1500/stock-vector-panda-logo-isolated-panda-head-on-white-background-asian-bear-mascot-idea-for-logo-emblem-413744626.jpg" alt="" className='logo' />
            </div>
            <div>
                <ul className='header-item'>
                    <Link to='/'><li>Home</li></Link>
                    <Link to='/About'><li>About</li></Link>
                    <Link to='/Contact'><li>Contact</li></Link>
                   
                </ul>
            </div>
        </div>
    )
}

export default Header
