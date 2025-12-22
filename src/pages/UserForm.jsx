import React from 'react'
import Steps from '../components/Steps'
import Preview from '../components/Preview'
const UserForm = () => {
  return (
    <>
    <div className='container'>
      <div className="row p-5">
        <div className="col-12 col-lg-6">
          <Steps/>
        </div>
        <div className="col-12 col-lg-6 ">
          <Preview/>
        </div>
      </div>

    </div>
    </>
  )
}

export default UserForm