import React from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { Link } from 'react-router-dom';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { IoIosDownload } from "react-icons/io";
import { FaHistory } from "react-icons/fa";
import Edit from '../Edit'
const Preview = () => {
  return (
    <div >
      <Stack direction={'row'} sx={{justifyContent:"flex-end"}}>
        <Stack direction={'row'} sx={{alignItems:'center'}}>
          {/* download */}
          <button className="btn fs-3   text-primary" >
            <IoIosDownload />
          </button>
          {/* edite */}
         
           <div>
            <Edit/>
           </div>
            
          
          {/* history */}
          <Link to={'/history'} className="btn fs-3  text-primary">
            <FaHistory />
          </Link>
          {/* back */}

          <Link to={'/resume'} className='btn text-primary'> BACK</Link>

          
        </Stack>

      </Stack>
      <Box component="section" >

       <Paper elevation={3} sx={{my:5, p: 2,textAlign:'center' }}>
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


       </Paper>
    </Box>
    </div>
  )
}

export default Preview