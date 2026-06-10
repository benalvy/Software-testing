import React from 'react'
import { FaPhoneVolume } from 'react-icons/fa6'
import { IoMailOpenOutline } from 'react-icons/io5'
import { LuClock3 } from 'react-icons/lu'
import { MdMyLocation } from 'react-icons/md'

function Contact() {
    return (
        <div className='bg-black'>
            <h1 className='text-center text-white pt-3'>Contact Us</h1>
            <div className='container pb-5'>
                <h4 className='text-white'><MdMyLocation className='text-danger' /> Kochi, Kerala, India</h4>
                <h4 className='text-white'><FaPhoneVolume className='text-danger' /> 9846256765</h4>
                <h4 className='text-white'><IoMailOpenOutline className='text-danger' /> someone@gmail.com</h4>
                <h4 className='text-white'><LuClock3 className='text-danger' /> Mon - Sat: 9:00 AM - 6:00 PM</h4>
            </div>
            <div className='container d-flex gap-3 py-2'>
                <h4 className='text-white'>Name:</h4>
                <form action="" className='form-control bg-black text-white border-1 outline-primary'>
                    <label htmlFor=" "></label>
                </form>
            </div>
            <div className='container d-flex gap-3 py-2'>
                <h4 className='text-white'>Email:</h4>
                <form action="" className='form-control bg-black text-white border-1 outline-primary'>
                    <label htmlFor=" "></label>
                </form>
            </div>
            <div className='container d-flex gap-3 py-2'>
                <h4 className='text-white'>Phone:</h4>
                <form action="" className='form-control bg-black text-white border-1 outline-primary'>
                    <label htmlFor=" "></label>
                </form>
            </div>
            <div className='container d-flex gap-3 py-4'>
                <h4 className='text-white'>Message:</h4>
                <textarea name="" id="" className='w-100 bg-black text-white border rounded'></textarea>
            </div>
            <div className='d-flex justify-content-center pb-3'>
                <button className='btn btn-success'>Submit</button>
            </div>
        </div>
    )
}

export default Contact