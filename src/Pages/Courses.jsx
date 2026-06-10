import React from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
function Courses() {
    const courses = [
        {
            id: 1,
            title: "Full Stack Development",
            image: "https://fullstackai.co/wp-content/uploads/2023/09/Featured-on-Full-Stack-AI-3.jpg",
            description:
                "Learn frontend and backend technologies to build complete web applications using modern frameworks and databases.",
        },
        {
            id: 2,
            title: "Python Development",
            image: "https://www.sirtbhopal.ac.in/assets/images/blogs/why-should-we-have-to-learn-python.webp",
            description:
                "Master Python programming for web development, automation, scripting, and software development projects.",
        },
        {
            id: 3,
            title: "Data Science",
            image: "https://www.brynmawr.edu/sites/default/files/styles/hero_inside_lg/public/migrated-files/field/intro-image/Data%20Science%20Web%20Graphic%20v1.jpg.webp?itok=wdSc6Fde",
            description:
                "Analyze data, create visualizations, and build predictive models using Python, statistics, and machine learning.",
        },
        {
            id: 4,
            title: "Artificial Intelligence",
            image: "https://itchronicles.com/wp-content/uploads/2020/11/where-is-ai-used-1024x683.jpg",
            description:
                "Explore AI concepts including machine learning, deep learning, natural language processing, and intelligent systems.",
        },
        {
            id: 5,
            title: "Cloud Computing",
            image: "https://www.mygreatlearning.com/blog/wp-content/uploads/2021/02/iStock-1230144854.jpg",
            description:
                "Learn cloud platforms, virtual machines, storage services, networking, and scalable application deployment.",
        },
        {
            id: 6,
            title: "DevOps",
            image: "https://shalb.com/wp-content/uploads/2019/11/Devops1.jpeg",
            description:
                "Understand CI/CD pipelines, containerization, automation, monitoring, and modern software delivery practices.",
        },
        {
            id: 7,
            title: "Cyber Security",
            image: "https://certiprof.com/cdn/shop/articles/Cybersecurity_certiprof.webp?v=1741879682",
            description:
                "Learn network security, ethical hacking, vulnerability assessment, risk management, and data protection techniques.",
        },
        {
            id: 8,
            title: "Mobile App Development",
            image: "https://img.magnific.com/free-vector/app-development-banner_33099-1720.jpg?semt=ais_hybrid&w=740&q=80",
            description:
                "Build Android and cross-platform mobile applications using modern frameworks, UI design principles, and APIs.",
        },
    ];
    return (
        <>
            <div className='bg-black'>
                <h1 className='text-center text-primary fw-bold pt-3'>Explore Our Professional Training Programs</h1>
                <div className='container mt-5'>
                    <Box
                        component="form"
                        sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
                        noValidate
                        autoComplete="off"
                    >
                        <TextField
                            className="w-100"
                            label="Search Your Course"
                            variant="outlined"
                            sx={{
                                "& .MuiOutlinedInput-root": {
                                    color: "gray", // input text color
                                    "& fieldset": {
                                        borderColor: "blue", // outline color
                                    },
                                    "&:hover fieldset": {
                                        borderColor: "white",
                                    },
                                    "&.Mui-focused fieldset": {
                                        borderColor: "blue",
                                    },
                                },
                                "& .MuiInputLabel-root": {
                                    color: "gray", // label color
                                },
                                "& .MuiInputLabel-root.Mui-focused": {
                                    color: "white", // focused label color
                                },
                            }}
                        />
                    </Box>
                </div>
                <div className='container'>
                    <div className='row'>
                        {
                            courses.map((emp, index) => (
                                <div className='col-lg-3 mt-5 pb-5 '>
                                    <Card style={{ width: '18rem' }} className='bg-black text-white border border-success'>
                                        <Card.Img variant="top" style={{ height: '160px' }} src={emp.image} />
                                        <Card.Body>
                                            <Card.Title>{emp.title}</Card.Title>
                                            <Card.Text>
                                                {emp.description}
                                            </Card.Text>
                                            <Button variant="primary"><Link to={'/courses'}></Link>Explore</Button>
                                        </Card.Body>
                                    </Card>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
        </>
    )
}

export default Courses
