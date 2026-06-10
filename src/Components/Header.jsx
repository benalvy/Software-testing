import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { Link } from 'react-router-dom';
function Header() {
    return (
        <>
            <Box sx={{ flexGrow: 1 }}>
                <AppBar position="static">
                    <Toolbar>
                        <IconButton
                            size="large"
                            edge="start"
                            color="inherit"
                            aria-label="menu"
                            sx={{ mr: 2 }}
                        >
                        </IconButton>
                        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                            <h2 className='fw-bold'><i>Software Training</i></h2>
                        </Typography>
                        <div className='d-flex gap-5 pe-5 list-unstyled text-bold fw-bold'>
                            <li><Link to={'/'} className='text-decoration-none text-white'>Home</Link></li>                           
                            <li><Link to={'/courses'} className='text-decoration-none text-white'>Courses</Link></li>
                            <li><Link to={'/trainers'} className='text-decoration-none text-white'>Trainers</Link></li>
                            <li><Link to={'/contact'} className='text-decoration-none text-white'>Contact</Link></li>
                        </div>
                    </Toolbar>
                </AppBar>
            </Box>
        </>
    )
}

export default Header
