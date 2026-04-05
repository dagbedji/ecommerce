import React from 'react'
import './Footer.css'
import footer_logo from '../Assets/logo_big.png'
import instagram_icon from '../Assets/instagram_icon.png'
import pintester_icon from '../Assets/pintester_icon.png'
import whatsapp_icon from '../Assets/whatsapp_icon.png'
const Footer = () => {
    const f_links = [{id:1, name: "Company"},{id:2, name: "Product"},{id:3, name: "Offices"},{id:4, name: "About"},{id:5, name: "Contact"}]
    const social = [{id:1, src : instagram_icon}, {id:2, src:pintester_icon}, {id:3, src:whatsapp_icon}]
    const currentYear = new Date().getFullYear();
  return (
    <div className='footer'>
      <div className="footer-logo">
        <img src={footer_logo} alt="" />
        <p>SHOPPER</p>
      </div>
      <ul className="footer-links">
        {f_links.map((link)=>(
            <li key={link.id}>{link.name}</li>
        ))}
      </ul>
      <div className="footer-social-icon">
          {social.map((item)=>(
            <div key={item.id} className="footer-icons-container">
              <img src={item.src} alt='' />
            </div>
                
            ))}
        
          
        
      </div>
      <div className="footer-copyright">
        <hr />
        <p>Copyright @ {currentYear} - All rights reserved.</p>
      </div>
    </div>
  )
}

export default Footer
