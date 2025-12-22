import React from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { Link } from 'react-router-dom';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { MdDelete } from "react-icons/md";
const History = () => {
  return (
    <div>
      <div>
        <h1 className='text-center my-5'>Downloaded Resume History</h1>
        <Link to={'/'}style={{marginTop:'-80px'}}  className='float-end ' >BACK</Link>
      </div>
        <Box component="section" className='container-fluid' >

    <div className='row'>
       <div className='col-md-4'>
           <Paper elevation={3} sx={{my:5, p: 2,textAlign:'center' }}>
          <div className='d-flex align-items-center justify-content-evenly '>
              <h6>Reciew AT: <br />
                24/6/2025,7:22:27 pm
              </h6>
              <Button className='btn text-danger fs-4 ms-5'><MdDelete /></Button>
          </div>
<div className='border rounded p-3'>
              <h2>Naem</h2>
              <h6>Job Title</h6>
              <p><span>Location</span>|<span>Email</span>|<samp>Phone</samp></p>
      
              <p>
                  <Link href={""}> GITHUB </Link>
                  <Link href={""}> LINKEDIN </Link>
                  <Link href={""}> PORTFOLIO </Link>
              </p>
              <Divider sx={{fontSize:"25px"}}>
                  Summary
                  
              </Divider>
              <p className='fs-5 text-start'>User summary</p>
              <Divider sx={{fontSize:"25px",marginBottom:"10px"}}>
                  Education
                  
              </Divider>
              <h6>User Education</h6>
              <p><span>College</span>|<span>University</span>|<samp>Year</samp></p>
      
               <Divider sx={{fontSize:"25px",marginBottom:"10px"}}>
                  Professional Experience
                  
              </Divider>
              <h6>User Education</h6>
              <p><span>Company</span>|<span>Location</span>|<samp>Duration </samp></p>
      
              <Divider sx={{fontSize:"25px",marginBottom:"10px"}}>
                  Skills
                  
              </Divider>
            <Stack spacing={2} direction="row" sx={{flexWrap:'wrap',gap:'10px'}}>
            
            <Button variant="contained">User Skills</Button>
            
          </Stack>
      
</div>
    
           </Paper>
       </div>
    </div>
    </Box>
    </div>
  )
}

export default History