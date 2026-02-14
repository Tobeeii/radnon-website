import React from 'react'
import Frame74 from "../../assets/Frame 74.png";
import './Createaccountpage.css'
import Arrowleft from '../../assets/arrow-left.png'
import { Link } from 'react-router-dom';

const Createaccountpage = () => {
  return (
    <div className="createaccount-container">
          <img src={Frame74} alt="" />
          <div className="content">
            <img src={Arrowleft} alt="" />
            <div className='below'>
              <div className='header'>
                <h6>Welcome to RadnonMedia👋</h6>
                <p>Your one-stop destination for billboard advertising</p>
              </div>
              <form action="">
                <div className='d div-1'>
                  <h6>Email</h6>
                  <input type="email" placeholder='Enter your email address' />
                </div>
                <div className='d div-2'>
                  <h6>Full name</h6>
                  <input type="text" placeholder='Enter your full name' />
                </div>
                <div className='d div-3'>
                  <h6>Password</h6>
                  <input type="password" placeholder='Enter your password'/>
                </div>
                <div className='d div-4'>
                  <h6>Confirm Password</h6>
                  <input type="password" placeholder='COnfirm your password'/>
                </div>
              </form>
              <p className='p-2'>I agree to the <span>privacy policy</span> and <span>terms of service</span>.</p>
              <button>Create Account</button>
              <div className='footer'>
                <p>Already have an account?</p>
                <Link to='/login'>Login</Link>
              </div>
              
            </div>
          </div>
        </div>
  )
}

export default Createaccountpage
