import React from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { Link } from 'react-router-dom';
import Divider from '@mui/material/Divider';

const Preview = () => {
  return (
    <>
      <Box component="section" >

       <Paper elevation={3} sx={{ p: 2,textAlign:'center' }}>
        <h2>Naem</h2>
        <h6>Job Title</h6>
        <p><span>Location</span>|<span>Email</span>|<samp>Phone</samp></p>

        <p>
            <Link href={""}> GITHUB </Link>
            <Link href={""}> LINKEDIN </Link>
            <Link href={""}> PORTFOLIO </Link>
        </p>
        <Divider>
            Summary
        </Divider>

       </Paper>
    </Box>
    </>
  )
}

export default Preview