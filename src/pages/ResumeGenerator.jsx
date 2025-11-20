import React from 'react'
import { FaFileDownload } from "react-icons/fa";
import { FcDocument } from "react-icons/fc";
import { Link } from 'react-router-dom';

const ResumeGenerator = () => {
  return (
    <div className='
    container-fluid'>
      <h2 className='mt-5 text-center'>Create a job-winning Resume in minutes</h2>
      <div style={{height:'70vh'}} className='row justify-content-center align-items-center'>
        <div className='
        col-4 border rounded shadow p-5 text-center'>
          <FcDocument className='fs-1 mb-3' />
          <h4>Add your information</h4>
          <p>Add pre-written example to each section</p>

          <h5>Step 1</h5>

        </div>
        <div className='col-1'></div>
        <div className='col-4 rounded border shadow p-5 text-center'>
          <FaFileDownload  className='text-danger fs-1 mb-3'/>
          <h4>Download your Resume</h4>
          <p>Download and start applying</p>
          <h5>Step 5</h5>
        </div>

      </div>
      <div className="text-center mb-5">
        <Link to={'/form'} className='btn'style={{backgroundColor:'purple'}}>
          LET'S START
        </Link>
      </div>

    </div>
   
  )
}

export default ResumeGenerator