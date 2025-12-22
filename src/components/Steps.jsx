import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { SiPanasonic } from 'react-icons/si';


const steps = ['Basic Infomation', 'Contact Details', 'Eduction details','Work Experience','Skills&Certification','Review'];



const Steps = () => {
  const skillSuggestionArray =['NODE JS','EXPRESS','MONGODB','REACT','ANGULAR','NEXT JS','BOOTSTRAP','TAILWIND','CSS','GIT']
   const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());
  const addSkil =()=>{
    console.log(addSkil)
  }
  //state for storing use input data
  const [userInput,setUserInput]=React.useState({
    personelData:{
      name:'',
      jobTitle:'',
      location:'',
      email:'',
      phone:'',
      github:'',
      linkedin:'',
      portfolio:''
    },
    education:{
      course:'',
      college:'',
      university:'',
      year:''
    },
    experience:{
      jobRole:'',
      company:'',
      jobLocation:'',
      duration:''
    },
    skills:[],

    summary:''
  })
  console.log(userInput);
  //creat useRef
  const userSkillRef=React.useRef()
  //add Skill
  const addSkill = (inputSkill) =>{
   //alert(userSkillRef.current.value)
   if(inputSkill){
    if(userInput.skills.includes(inputSkill)){
      alert('Given Skill is already existing!!! add another....')

    }
    else{
      setUserInput({...userInput,skills:[...userInput.skills,inputSkill]})

    }
   }


  }
 // remove
 const removeSkill = (skill) =>{
  setUserInput({...userInput,skills:userInput.skills.filter(item=>item!=skill)})

 }
   

    const isStepOptional = (step) => {
    return step === 1;
  };

   const isStepSkipped = (step) => {
    return skipped.has(step);
  };

    const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

    const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

   const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };
    const handleReset = () => {
    setActiveStep(0);
  };

  // render the content corresponding to array index

  const renderStepArrayContent = (stepCount)=>{
    switch(stepCount){
      case 0: return(
        <div>
          <h3>Personal Details</h3>
          <div className='d-flex row p-3'>
             <TextField id="standard-basic-name" label="Full Name" variant="standard" onChange={e=>setUserInput({...userInput,personelData:{...userInput.personelData,name:e.target.value}})} value={userInput.personelData.name} />
              <TextField id="standard-basic-job" label="Job Title" variant="standard" onChange={e=>setUserInput({...userInput,personelData:{
                ...userInput.personelData,jobTitle:e.target.value
              }})} value={userInput.personelData.jobTitle}/>
               <TextField id="standard-basic-location" label="Location" variant="standard" onChange={e=>setUserInput({...userInput,personelData:{...userInput.personelData,location:e.target.value}})}value={userInput.personelData.location} />

          </div>
        </div>
      )
       case 1: return(
        <div>
          <h3>Contact Details</h3>
          <div className='d-flex row p-3'>
             <TextField id="standard-basic-email" label="Email" variant="standard" onChange={e=>setUserInput({...userInput,personelData:{...userInput.personelData,email:e.target.value}})}value={userInput.personelData.email}/>
              <TextField id="standard-basic-phone" label="Phone Number" variant="standard"onChange={e=>setUserInput({...userInput,personelData:{...userInput.personelData,phone:e.target.value}})} value={userInput.personelData.phone}/>
               <TextField id="standard-basic-github" label="Github profile Link" variant="standard" onChange={e=>setUserInput({...userInput,personelData:{...userInput.personelData,github:e.target.value}})}value={userInput.personelData.github}/>
                <TextField id="standard-basic-linkedin" label="Linkedin Profile Link" variant="standard"onChange={e=>setUserInput({...userInput,personelData:{...userInput.personelData,linkedin:e.target.value}})} value={userInput.personelData.linkedin}/>
                 <TextField id="standard-basic-portfolio" label="Portfolio Link" variant="standard" onChange={e=>setUserInput({...userInput,personelData:{...userInput.personelData,portfolio:e.target.value}})}value={userInput.personelData.portfolio}/>

          </div>
        </div>
      )
       case 2: return(
        <div>
          <h3>Education Details</h3>
          <div className='d-flex row p-3'>
             <TextField id="standard-basic-Couse" label="Couse Name" variant="standard" onChange={e=>setUserInput({...userInput,education:{...userInput.education,course:e.target.value}})}value={userInput.education.course}/>
              <TextField id="standard-basic-College" label="College Name" variant="standard" onChange={e=>setUserInput({...userInput,education:{...userInput.education, college:e.target.value}})} value={userInput.education.college}/>
                <TextField id="standard-basic-university" label="University" variant="standard" onChange={e=>setUserInput({...userInput,education:{...userInput.education,university:e.target.value}})} value={userInput.education.university}/>
               <TextField id="standard-basic-Year" label="Year of passout" variant="standard" onChange={e=>setUserInput({...userInput,education:{...userInput.education,  year:e.target.value}})} value={userInput.education.year}/>

          </div>
        </div>
      )
       case 3: return(
        <div>
          <h3>Professional Details</h3>
          <div className='d-flex row p-3'>
             <TextField id="standard-basic-role" label="Job or Internship" variant="standard" onChange={e=>setUserInput({...userInput,experience:{...userInput.experience, jobRole:e.target.value}})}value={userInput.experience.jobRole}/>
              <TextField id="standard-basic-company" label="Company Name" variant="standard"  onChange={e=>setUserInput({...userInput,experience:{...userInput.experience, company:e.target.value}})}value={userInput.experience.company}/>
               <TextField id="standard-basic-company location" label="Company Location" variant="standard"  onChange={e=>setUserInput({...userInput,experience:{...userInput.experience, jobLocation:e.target.value}})}value={userInput.experience.jobLocation}/>
               <TextField id="standard-basic-duration" label="Duration" variant="standard"  onChange={e=>setUserInput({...userInput,experience:{...userInput.experience, duration:e.target.value}})}value={userInput.experience.duration}/>

          </div>
        </div>
      )
       case 4: return(
        <div>
          <h3>Skills</h3>
          <div className='d-flex align-items-center justify-content-between  p-3'>
             {/* <TextField sx={{width:'400px'}} id="standard-basic-skill" label="Add skills" variant="standard" /> */}
             <input ref={userSkillRef} type="text" className=" form-control"placeholder='Add Skills' />
              <Button onClick={()=>addSkill(userSkillRef.current.value)} variant="text">ADD</Button>

          </div>
          <h5>Suggestions :</h5>
          <div className="d-flex flex-wrap justify-content-between my-3"> 
            {skillSuggestionArray.map(userSkill=>(
               <Button onClick={()=>addSkill(userSkill)} className='m-1' key={userSkill} variant="outlined">{userSkill}</Button>
            ))}
          </div>
          <h5>Added skills</h5>
          <div className="d-flex flex-wrap justify-content-between my-3"> 
            {/* span must duplicate according to the user added skill  */}
          {/* add Skill */}
          {
            userInput.skills.length>0?userInput.skills.map(skill=>( <span  key={skill} className='btn btn-primary  d-flex align-items-center justify-content-center my-1'>{skill} <button onClick={()=>removeSkill(skill)} className='text-light btn'>X</button></span>)): <samp>NIL</samp>
          }
          </div>
        </div>
      )
       case 5: return( 
        <div>
          <h3>Professional Summary</h3>
          <div className='d-flex row p-3'>
             <TextField id="standard-basic-Summary" label="Write a short summary of yourself" multiline rows={4} 
            variant="standard"  onChange={e=>setUserInput({...userInput,summary:e.target.value})}value={userInput.summary}/>
            
          </div>
        </div>
      )
w
      default:return Null

    }

  }

  return (
    <Box sx={{ width: '100%' }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps={};
          const labelProps={};
          if (isStepOptional(index)) {
            labelProps.optional = (
              <Typography variant="caption">Optional</Typography>
            );
          }
          if (isStepSkipped(index)) {
            stepProps.completed = false;
          }
          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you&apos;re finished
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Box sx={{ flex: '1 1 auto' }} />
            <Button onClick={handleReset}>Reset</Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
          {/* View of each step  */}
          <Box>
            {renderStepArrayContent(activeStep)}


          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: '1 1 auto' }} />
            {isStepOptional(activeStep) && (
              <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                Skip
              </Button>
            )}
            <Button onClick={handleNext}>
              {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
            </Button>
          </Box>
        </React.Fragment>
      )}
    </Box>
  )
}

export default Steps   