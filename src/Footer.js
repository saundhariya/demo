import React from 'react'
import './css/Footer.css'
const Footer = () => {
  return (
    <div className="Footer">
        <div className="Footer-section footer-left">
            <img src="" alt="Company logo" className="Footer-logo" />
        </div>

        <div className="Footer-section footer-center">
            <p>123, Main street,Namakkal,Tamil Nadu,India</p>
            <p>@ 2025 YourCompanyName</p>
        </div>

        <div className="Footer-section footer-right">
            <p>Email:contact@yourcompany.com</p>
            <p>Phone:+91 8122745066</p>
        </div>
  </div>
  )
}

export default Footer