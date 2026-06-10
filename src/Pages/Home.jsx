import React from 'react'
import { Card } from 'react-bootstrap'
import Rating from '@mui/material/Rating';
import Stack from '@mui/material/Stack';
function Home() {
    const courses = [
        {
            id: 1,
            title: "Full Stack Development",
            description:
                "Learn frontend and backend technologies to build complete web applications using modern frameworks and databases.",
        },
        {
            id: 2,
            title: "Python Development",
            description:
                "Master Python programming for web development, automation, scripting, and software development projects.",
        },
        {
            id: 3,
            title: "Data Science",
            description:
                "Analyze data, create visualizations, and build predictive models using Python, statistics, and machine learning.",
        },
        {
            id: 4,
            title: "Artificial Intelligence",
            description:
                "Explore AI concepts including machine learning, deep learning, natural language processing, and intelligent systems.",
        },
        {
            id: 5,
            title: "Cloud Computing",
            description:
                "Learn cloud platforms, virtual machines, storage services, networking, and scalable application deployment.",
        },
        {
            id: 6,
            title: "DevOps",
            description:
                "Understand CI/CD pipelines, containerization, automation, monitoring, and modern software delivery practices.",
        },
        {
            id: 7,
            title: "Cyber Security",
            description:
                "Learn network security, ethical hacking, vulnerability assessment, risk management, and data protection techniques.",
        },
        {
            id: 8,
            title: "Mobile App Development",
            description:
                "Build Android and cross-platform mobile applications using modern frameworks, UI design principles, and APIs.",
        }
    ];
    return (
        <>
            <div style={{ backgroundImage: 'url("https://img.magnific.com/free-photo/sketchpad-books-black-desk_23-2148193382.jpg?semt=ais_hybrid&w=740&q=80")', backgroundAttachment: "fixed", backgroundPosition: "center", backgroundSize: "cover", backgroundAttachment: "fixed", backgroundBlendMode: "darken" }} className='bg-no-repeat bg-cover'>
                <h1 className='text-center pt-5 fw-bold text-white'>Build Your Tech Career With Industry-Ready Training</h1>
                <p className='text-center mt-5 mb-5 fs-4 pt-5 fw-bold text-white'>Learn from experienced trainers, work on real-world projects,get placement support.</p>
                <div className='d-flex justify-content-center gap-3 container mt-5'>
                    <button className='btn btn-warning mt-5 fw-bold'>Explore Courses</button>
                    <button className='btn btn-danger mt-5 fw-bold'>Contact Us</button>
                </div>
                <h1 className='text-center fw-bold text-white mt-5'>Trending Courses</h1>
                <div className='container mt-5 pb-5'>
                    <div className='row gap-5'>
                        {
                            courses.map((emp, index) => (
                                <Card border="primary" style={{ width: '18rem' }}>
                                    <Card.Header className='fw-bold'>Course</Card.Header>
                                    <Card.Body>
                                        <Card.Title className='text-primary'>{emp.title}</Card.Title>
                                        <Card.Text>
                                            {emp.description}
                                        </Card.Text>
                                        <button className='btn btn-primary'>Go To Course</button>
                                    </Card.Body>
                                </Card>
                            ))
                        }
                    </div>
                </div>
                <h1 className='text-center text-primary mt-5'>Why Choose Us</h1>
                <div className='container'>
                    <h3 className='text-warning'>Reviews</h3>
                    <div className='pb-5'>
                        <Card className='border-3 border-primary'>
                            <Card.Header className='fw-bold'>Review</Card.Header>
                            <Card.Body>
                                <blockquote className="blockquote mb-0">
                                    <p>
                                        "The trainers explained every concept clearly with practical examples. The hands-on projects helped me build confidence and improve my coding skills."
                                    </p>
                                    <footer className="blockquote-footer">
                                        <cite title="Source Title">Sumesh Mbbs</cite>
                                    </footer>
                                </blockquote>
                                <Stack spacing={1}>
                                    <Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
                                </Stack>
                            </Card.Body>
                        </Card>
                         <Card className='mt-3 border-3 border-primary'>
                            <Card.Header className='fw-bold'>Review</Card.Header>
                            <Card.Body>
                                <blockquote className="blockquote mb-0">
                                    <p>
                                        "An excellent learning experience. The course content was well-structured, and the mentors were always available to clear doubts and guide us."
                                    </p>
                                    <footer className="blockquote-footer">
                                        <cite title="Source Title">Priya Nair – Data Science</cite>
                                    </footer>
                                </blockquote>
                                <Stack spacing={1}>
                                    <Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
                                </Stack>
                            </Card.Body>
                        </Card>
                        <Card className='mt-3 border-3 border-primary'>
                            <Card.Header className='fw-bold'>Review</Card.Header>
                            <Card.Body>
                                <blockquote className="blockquote mb-0">
                                    <p>
                                        "The AI course covered everything from the basics to advanced topics. The real-world projects and assignments made learning engaging and effective."
                                    </p>
                                    <footer className="blockquote-footer">
                                        <cite title="Source Title">Arjun Menon – Artificial Intelligence</cite>
                                    </footer>
                                </blockquote>
                                <Stack spacing={1}>
                                    <Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
                                </Stack>
                            </Card.Body>
                        </Card>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Home
