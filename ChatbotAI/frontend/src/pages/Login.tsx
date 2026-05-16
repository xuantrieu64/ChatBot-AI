import { Button, Typography } from '@mui/material'
import Box from '@mui/material/Box'
import CustomizedInput from '../components/shared/CustomizedInput'
import { MdLogin } from "react-icons/md";
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Login = () => {
  const auth = useAuth();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    // console.log(email, password);

    try {
      toast.loading("Signing In", {id: "login"});
      await auth?.login(email, password);
      toast.success("Signed In Successfully", {id: "login"});
    } catch (error) {
      console.log(error);
      toast.error("Signing In Failed", {id: "login"});
    }
  }
  return (
    <>
      <Box className='w-full h-full flex flex-1'>
        <Box className='p-2 mt-4'
          sx={{
            display: {
              xs: "none",
              sm: "none",
              md: "flex",
            },
          }}>
          <img src="ai.png" alt="Robot" className='w-100' />
        </Box>
        <Box className='flex justify-center items-center p-0.5 ms-auto mt-4' sx={{ flex: { xs: 1, md: 0.5 } }}>
          <form onSubmit={(handleSubmit)} className='m-auto p-7 shadow-[10px_10px_20px_#000] rounded-b-lg border-none'>
            <Box className='flex flex-col justify-center'>
              <Typography variant='h4' className='text-center p-0.5 font-medium'>Login</Typography>
              <CustomizedInput type='email' name='email' label='Email'/>
              <CustomizedInput type='password' name='password' label='Password'/>
              <Button type='submit' className='m-auto!' sx={{ 
                px: 2,
                py: 1.5,
                mt: 1,
                width: "430px",
                borderRadius: 2,
                bgcolor: "#00fffc",
                ":hover": {
                  bgcolor: "white",
                  color: "black",
                }
               }}
               endIcon={<MdLogin/>}
               >
                Login
               </Button>
            </Box>
          </form>
        </Box>
      </Box>
    </>
  )
}

export default Login