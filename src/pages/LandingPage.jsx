import React from 'react'
import { Link } from 'react-router-dom'

const LandingPage = () => {
  return (
  <div>
      <section className='container-fluid  first' style={{width:'100%',height:'100vh',backgroundImage:"url('https://static.vecteezy.com/system/resources/thumbnails/002/826/433/small/application-for-jobs-and-interviews-concept-female-is-hoping-for-a-resume-and-recruiter-considering-application-hr-manager-making-hiring-decision-free-photo.jpg ",backgroundAttachment:'fixed',backgroundSize:'cover',backgroundPosition:'left'}} id='part1'>
        <div className="row pt-5">
          <div className="col-12 col-md-4"></div>
          <div className="col-12 col-md-4 shadow border py-5 rounded mt-5 text-center" style={{backgroundColor:"rgb(255,255,255,0.3)"}}>
            <h3>Designed to get hired.</h3>
            <h4>Your skills,your story,your next job-all in one.</h4>
            <Link to={'/resume'}>
            <button className="btn "style={{backgroundColor:'purple'}}>Make Your Resume</button>
            </Link>
  
          </div>
          <div className="col-12 col-md-4"></div>
  
        </div>
  
      </section>

      {/* tools */}
      <section className='tools p-5'>
        <h1 className='text-center'>Tools</h1>
       <div className='row align-items-center'>
          <div className='tool-content col-12 col-md-6 p-5 mb-5'>
            <h4>Resume</h4>
            <p>Create unlimited new resume and easily edit them afterwards</p>

            <h4>Cover Letters</h4>
            <p>Easily write professional cover letters.</p>

            <h4>Jobs</h4>
            <p>Automatically receive new and relevant job postings.</p>

            <h4>Applications</h4>
            <p>Effortlessly manage and track your job applications in an organized manner.</p>

          </div>
          <div className='tool-image col-12 col-md-6'>
            <img className='w-75 ms-5 'src="https://cdn-images.zety.com/pages/zety_in_resume_with_photo_2.jpg" alt="no image" />
          </div>
       </div>
         
      </section>
      {/* fixed image */}
            <section  style={{width:'100%',height:'100vh',backgroundImage:"url('https://media.istockphoto.com/id/1359838986/photo/the-manager-is-reading-the-resume-and-is-interviewing-the-new-employee-negotiating-business.jpg?s=612x612&w=0&k=20&c=x6gpp9jg1zb0rJ3Xnvor4dZT8-mAGQ4XAza4y3cN_-w= ",backgroundAttachment:'fixed',backgroundSize:'cover',backgroundPosition:'left'}} id='part1'>
      
  
      </section>

        {/* Testimony */}
      <section className='tools p-5'>
        <h1 className='text-center my-3'>Testimony</h1>
       <div className='row align-items-center p-5'>
          <div className='tool-content col-12 col-md-6 p-5 mb-5'>
            <h3 className='mb-5'>Trusted by professionals worldwide</h3>
            <p className='fs-5'>At LiveCareer,we don't just help you create resume-we help you land the job.Whether your're a seasoned professional or just starting out,our tools are designed to get results</p>

          
            <p className='fs-5'>In fact,users who used LiveCareer reported getting hired an average of 48 days faster.</p>

            
            <p className='fs-5'>Join thousands of job-seekers who've fast-tracked their careers with a resume that truly stands out.</p>

            

          </div>
          <div className='tool-image col-12 col-md-6'>
            <div className="row">
              <div className="col-12 col-md-3">
                <img className='w-100' src="https://media.istockphoto.com/id/615279718/photo/businesswoman-portrait-on-white.jpg?s=612x612&w=0&k=20&c=Aa2Vy4faAPe9fAE68Z01jej9YqPqy-RbAteIlF3wcjk=" alt="no image" />
              </div>
              <div className="col-12 col-md-3">
                <img className='w-100' src="https://t4.ftcdn.net/jpg/00/88/98/25/360_F_88982561_xPwMbWzwIraTOoHJBEkbEzwXvlxJePPS.jpg" alt="no image" />
              </div>
              <div className="col-12 col-md-3">
                <img className='w-100' src="https://www.shutterstock.com/image-photo/official-portrait-blonde-woman-260nw-323368394.jpg" alt="no image" />
              </div>
              <div className="col-12 col-md-3">
                <img className='w-100' src="https://t3.ftcdn.net/jpg/00/75/33/10/360_F_75331081_axIcnWZnT1RbSsPGlgLQaCftelG158KV.jpg" alt="no image" />
              </div>
            </div>
             <div className="row">
              <div className="col-12 col-md-3">
                <img className='w-100' src="https://media.istockphoto.com/id/615279718/photo/businesswoman-portrait-on-white.jpg?s=612x612&w=0&k=20&c=Aa2Vy4faAPe9fAE68Z01jej9YqPqy-RbAteIlF3wcjk=" alt="no image" />
              </div>
              <div className="col-12 col-md-3">
                <img className='w-100' src="https://t4.ftcdn.net/jpg/00/88/98/25/360_F_88982561_xPwMbWzwIraTOoHJBEkbEzwXvlxJePPS.jpg" alt="no image" />
              </div>
              <div className="col-12 col-md-3">
                <img className='w-100' src="https://www.shutterstock.com/image-photo/official-portrait-blonde-woman-260nw-323368394.jpg" alt="no image" />
              </div>
              <div className="col-12 col-md-3">
                <img className='w-100' src="https://t3.ftcdn.net/jpg/00/75/33/10/360_F_75331081_axIcnWZnT1RbSsPGlgLQaCftelG158KV.jpg" alt="no image" />
              </div>
            </div>
             <div className="row">
              <div className="col-12 col-md-3">
                <img className='w-100' src="https://media.istockphoto.com/id/615279718/photo/businesswoman-portrait-on-white.jpg?s=612x612&w=0&k=20&c=Aa2Vy4faAPe9fAE68Z01jej9YqPqy-RbAteIlF3wcjk=" alt="no image" />
              </div>
              <div className="col-12 col-md-3">
                <img className='w-100' src="https://t4.ftcdn.net/jpg/00/88/98/25/360_F_88982561_xPwMbWzwIraTOoHJBEkbEzwXvlxJePPS.jpg" alt="no image" />
              </div>
              <div className="col-12 col-md-3">
                <img className='w-100' src="https://www.shutterstock.com/image-photo/official-portrait-blonde-woman-260nw-323368394.jpg" alt="no image" />
              </div>
              <div className="col-12 col-md-3">
                <img className='w-100' src="https://t3.ftcdn.net/jpg/00/75/33/10/360_F_75331081_axIcnWZnT1RbSsPGlgLQaCftelG158KV.jpg" alt="no image" />
              </div>
            </div>
          
          </div>
       </div>
         
      </section>
  </div>
  )
}

export default LandingPage