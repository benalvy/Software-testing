import React from 'react'
import { Link } from 'react-router-dom'
import { MdMyLocation } from "react-icons/md";
import { FaFacebook, FaLinkedin, FaPhoneVolume, FaTwitter, FaYoutube } from "react-icons/fa6";
import { IoMailOpenOutline } from "react-icons/io5";
import { LuClock3 } from "react-icons/lu";
import { TbBrandGithubFilled } from 'react-icons/tb';
function Footer() {
  return (
    <>
      <div className='bg-dark 'style={{height:'45vh'}}>
        <div className='container bg-dark'>
        <div className='row'>
            <div className='col-lg-3 container-fluid text-white py-3'>
                <h3>About Us</h3>
                <p>Empowering students and professionals with industry-ready skills in Software Development, Data Science, Artificial Intelligence, Cloud Computing, and emerging technologies. Our mission is to bridge the gap between academic learning and industry requirements.</p>
            </div>
            <div className='col-lg-3'>
                    <ul className='mt-3'>
                        <h3 className='text-white'>Quick Links</h3>
                        <li><Link to={'/contact'} className='text-decoration-none'>Contact</Link></li>
                        <li><Link to={'/courses'} className='text-decoration-none'>Courses</Link></li>
                        <li><Link to={'/'} className='text-decoration-none'>Home</Link></li>
                        <li><Link to={'/trainers'} className='text-decoration-none'>Trainers</Link></li>
                    </ul>
            </div>
            <div className='col-lg-3'>
                <h3 className='text-white py-3'>Contact Us</h3>
                <p className='text-white'><MdMyLocation  className='text-danger'/> Kochi, Kerala, India</p>
                <p className='text-white'><FaPhoneVolume  className='text-danger'/> 9846256765</p>
                <p className='text-white'><IoMailOpenOutline  className='text-danger'/> someone@gmail.com</p>
                <p className='text-white'><LuClock3 className='text-danger'/> Mon - Sat: 9:00 AM - 6:00 PM</p>
            </div>
            <div className='col-lg-3'>
                <h3 className='text-white py-3'>Social Media</h3>
                <div className='text-white fs-2 d-flex gap-3'>
                    <FaLinkedin />
                    <TbBrandGithubFilled />
                    <FaYoutube />
                    <FaTwitter />
                    <FaFacebook />
                </div>
            </div>
        </div>
      </div>
      <p className='text-center text-white py-2'>© 2026 TechNova Institute. All Rights Reserved.</p>
      </div>
    </>
  )
}

export default Footer
