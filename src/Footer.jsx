/*footer*/
import React, { Component } from 'react'

export default class Footer extends Component {
  render() {
    return (
      <footer className=' text-white w-full '>
        <div className='flex flex-wrap bg-[#2c3e50] p-20 '>
          <div className='md:w-1/3 sm:w-full sm:mb-3'>
            <h3 className='font-semibold'>LOCATION</h3>
            <p>2215 John Daniel Drive</p>
            <p>Clark, MO 65243</p>
          </div>
          <div className='md:w-1/3 sm:w-full sm:mb-3'>
            <h3 className='font-semibold mb-3'>AROUND THE WEB</h3>
          <div>
  <span className="fa-stack fa-lg mb-3 sicons" style={{verticalAlign: 'top'}}>
    <i className="fa-regular fa-circle fa-stack-2x sbordericon" />
    <i className="fa-solid fa-circle fa-stack-2x ssolidicon" style={{color: '#007aff'}} />
    <i className="fa-brands fa-facebook-f siconhover fa-stack-1x" />
  </span>
  <span className="fa-stack fa-lg mb-3 sicons" style={{verticalAlign: 'top'}}>
    <i className="fa-regular fa-circle fa-stack-2x sbordericon" />
    <i className="fa-solid fa-circle fa-stack-2x ssolidicon" style={{color: '#007aff'}} />
    <i className="fa-brands fa-instagram siconhover fa-stack-1x" />
  </span>
  <span className="fa-stack fa-lg mb-3 sicons" style={{verticalAlign: 'top'}}>
    <i className="fa-regular fa-circle fa-stack-2x sbordericon" />
    <i className="fa-solid fa-circle fa-stack-2x ssolidicon" style={{color: '#007aff'}} />
    <i className="fa-brands fa-twitter siconhover fa-stack-1x" />
  </span>
  <span className="fa-stack fa-lg mb-3 sicons" style={{verticalAlign: 'top'}}>
    <i className="fa-regular fa-circle fa-stack-2x sbordericon" />
    <i className="fa-solid fa-circle fa-stack-2x ssolidicon" style={{color: '#007aff'}} />
    <i className="fa-brands fa-linkedin siconhover fa-stack-1x" />
  </span>
</div>

          </div>
          <div className='md:w-1/3 sm:w-full sm:mb-3'>
            <h3 className='font-semibold'>LOCATION</h3>
            <p>2Freelance is a free to use, licensed Bootstrap theme created by Route</p>
          </div>
        </div>
        <div className='p-10 bg-[#1a252f]'>
          <p>
            Copyright © Your Website 2025
          </p>
        </div>
      </footer>
    )
  }
}
