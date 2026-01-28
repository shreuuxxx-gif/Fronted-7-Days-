import React from 'react'
import "./Footer.css"

const Footer = () => {
  return (
    <div className='Footer-style'>
        <div>
            <ol className='Card'>
                <h2>About Zomato</h2>
                <p>Work with us</p>
                <p>Investor relations</p>
                <p>Report Fruad</p>
                <p>Press kit</p>
                <p>Contact us</p>
            </ol>
        </div>
        <div>
            <ol className='Card'>
                <h2>Zomaverse</h2>
                <p>Zomato live</p>
                <p>Zomaland</p>
                <p>Weather land</p>
                <p>Hyperpure</p>
                <p>Feeding India</p>
            </ol>
        </div>
        <div>
            <ol className='Card'>
                <h2>For Restaurants</h2>
                <p>Partner with us</p>
                <p>Apps for you</p>
            </ol>
        </div>
        <div>
            <ol className='Card'>
                <h2>Learn More</h2>
                <p>Privacy</p>
                <p>Security</p>
                <p>Terms</p>
            </ol>
        </div>
        <div className='media'>
            <ol>
                <h2 className='social'>Social Links</h2>
                <img src="https://c8.alamy.com/comp/3BJRB2C/social-media-app-icon-set-linkedin-facebook-instagram-youtube-and-x-former-twitter-circle-solid-black-button-vector-icons-3BJRB2C.jpg" alt="" className='logo'/>
            </ol>
            
        </div>
    </div>
  )
}

export default Footer