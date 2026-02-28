import React from 'react'
import './My.css'
const My=()=>{
      return(
        <div className='all'>
            <center>
            <h1>My Login</h1>
            <h3>Welcom to the web</h3>
            <p>This web site is very useful to all the users</p>
            <h2>Create Account</h2>
            <div className='log'>
            <h3>USER LOGIN</h3>
            <div><input type='email' placeholder='Enter your email'></input></div><br/>
            <div><input type='password' placeholder='Enter your password'></input></div><br/>
            <div><input type='dob' placeholder='Enter your DOB'></input></div><br/>
            <div className='forget'><a href='#'>Forget password </a>
            <button>Login</button></div><br/>
            <div>
                <h4>Login|Interface|Features</h4>
            </div>
            </div>
            </center>
            </div>
      )
}
export default My;