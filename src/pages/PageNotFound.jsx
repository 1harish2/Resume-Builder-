import React from 'react'
import { Link } from 'react-router-dom'

const PageNotFound = () => {
  return (
   <div style={{height:'80vh'}}className='d-flex flex-column justify-content-center align-items-center my-5'>
    <img width={'300px'}src="https://tpsc.onlinetripura.in/images/page_lost.gif" alt="no image" />
    <h1>Page Not Found</h1>
    <h5 className='my-4'>
      Sorry,We couldn't find the page.
    </h5>
    <Link to={'/'}className='btn btn-primary'>Back to Home</Link>
   </div>
  )
}

export default PageNotFound