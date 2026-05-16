import { AppBar, Toolbar } from '@mui/material'
import Logo from './shared/Logo';
import { useAuth } from '../context/AuthContext';
import NavigationLink from './shared/NavigationLink';

const Header = () => {
  const auth = useAuth();
  return (
    <>
      <AppBar position="static" className='bg-transparent shadow-none'>
        <Toolbar className='flex'>
          <Logo />
          <div className="ms-auto">
            {
              auth?.isLoggedIn ? (
                <>
                  <NavigationLink bg='#00fffc' to='/chat' text='Go to Chat' textColor='black' />
                  <NavigationLink bg='#51538f' textColor='white' to='/' text='logout' onClick={auth.logout} />
                </>
              ) : (
                <>
                  <NavigationLink bg='#00fffc' to='/login' text='Login' textColor='black' />
                  <NavigationLink bg='#51538f' to='/signup' text='Signup' textColor='white'  />
                </>
              )
            }
          </div>
        </Toolbar>
      </AppBar>
    </>
  )
}

export default Header