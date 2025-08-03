/*not found*/

import React, { Component } from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  
    return (
      <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h1>404 - Page Not Found</h1>
      <p>This page doesn’t exist. Let’s go back home.</p>
      <Link to="/home"></Link>
      <Link to="/">
        <button className='btn'>Go to Home</button>
      </Link>
    </div>
    )
  
}
