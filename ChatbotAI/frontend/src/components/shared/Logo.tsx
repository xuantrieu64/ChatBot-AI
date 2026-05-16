import React from 'react'
import { Typography } from '@mui/material'
import { Link } from 'react-router-dom'

const Logo = () => {
    return (
        <Link to={"/"}>
            <div className='flex mr-auto items-center gap-1'>
                <img src="openai.png" alt="openai" className='invert-100 w-10 h-10' />
                <Typography className='hidden md:block mr-auto font-extrabold shadow-[2px_2px_20px_#000]'>
                    <span className='size-5'>Chatbot AI</span>
                </Typography>
            </div>
        </Link>
    )
}

export default Logo