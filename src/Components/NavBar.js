import React from 'react'
import './NavBar.css'

function NavBar() {
  return (
    
       <div className='nav'>
        <h1>Smart campus Portal</h1>
        
        <ul>
            <li><a href='/home'>Home</a></li><br></br>
             <li><a href='/about'>About</a></li><br></br>
              <li><a href='/contact'>Contact</a></li><br></br>
               <li><a href='/students'>Students</a></li><br></br>
                <li><a href='/courses'>Courses</a></li><br></br>
        </ul>
      </div>
    
  )
}

export default NavBar
