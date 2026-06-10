import React from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Card from 'react-bootstrap/Card';
function Trainers() {
    const trainers = [
        {
            id: 1,
            name: "Rajendra Prasad",
            specialization: "Full Stack Development",
            image: "https://media.easy-peasy.ai/fb97cb03-6b72-4b00-ac27-f2c1ecd44e98/42bde7f4-8e1c-4205-bffe-5a23feae468a_medium.webp"
        },
        {
            id: 2,
            name: "Anjali Nair",
            specialization: "Python Development",
            image: "https://cdn.pixabay.com/photo/2024/08/31/21/30/ai-generated-9012418_1280.png"
        },
        {
            id: 3,
            name: "Vikram Menon",
            specialization: "Data Science",
            image: "https://cdn.pixabay.com/photo/2023/04/28/23/32/ai-generated-7957457_1280.png"
        },
        {
            id: 4,
            name: "Priya Sharma",
            specialization: "Artificial Intelligence",
            image: "https://asset.gecdesigns.com/img/wallpapers/beautiful-young-woman-ai-generated-wallpaper-sr10092405-cover.webp"
        },
        {
            id: 5,
            name: "Arun Kumar",
            specialization: "Cloud Computing",
            image: "https://img.freepik.com/premium-photo/good-looking-indian-young-male-wearing-shirt-generative-ai_802140-1336.jpg?semt=ais_hybrid&w=740&q=80"
        },
        {
            id: 6,
            name: "Sneha Joseph",
            specialization: "DevOps",
            image: "https://imgcdn.stablediffusionweb.com/2024/11/6/8708a5a1-2092-49ef-bb2b-d8c9567f3595.jpg"
        },
        {
            id: 7,
            name: "Rahul Verma",
            specialization: "Cyber Security",
            image: "https://s.magicaitool.com/nanobanana/nano-banana-lora/ai-man-filter/after2.webp"
        },
        {
            id: 8,
            name: "Neethu Thomas",
            specialization: "Mobile App Development",
            image: "https://aigptjournal.com/wp-content/uploads/2024/03/DALL%C2%B7E-2024-03-01-17.30.54-Create-a-professional-LinkedIn-profile-photo-of-a-business-woman.-She-should-be-dressed-in-a-modern-stylish-business-suit-presenting-a-confident-and.webp"
        }
    ];
    return (
        <>
            <div className='bg-black'>
                <h1 className='text-center text-white pt-4 pb-3'>Our Skilled Trainers</h1>
                <div className='container'>
                    <Box
                        component="form"
                        sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
                        noValidate
                        autoComplete="off"
                    >
                        <TextField
                            className="w-100"
                            label="Search Your Trainer"
                            variant="outlined"
                            sx={{
                                "& .MuiOutlinedInput-root": {
                                    color: "white", // input text color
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
                                    color: "white", // label color
                                },
                                "& .MuiInputLabel-root.Mui-focused": {
                                    color: "white", // focused label color
                                },
                            }}
                        />
                    </Box>
                </div>
                <div className='container mt-5 pb-5'>
                    <div className='row mt-3'>
                        {
                            trainers.map((emp, index) => (
                                <div className='col-lg-3 mt-5'>
                                    <Card className='border border-primary bg-black text-white' style={{ width: '18rem' }}>
                                        <Card.Img variant="top" style={{ height: '260px' }} src={emp.image} />
                                        <Card.Body>
                                            <Card.Title>{emp.name}</Card.Title>
                                            <Card.Text className='fw-bold'>
                                                -{emp.specialization}
                                            </Card.Text>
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

export default Trainers
