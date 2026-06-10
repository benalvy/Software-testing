import "./App.css";
import Header from "./Components/Header";
import { Route,Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Contact from "./Pages/Contact";
import Courses from "./Pages/Courses";
import Trainers from "./Pages/Trainers";
import Footer from "./Components/Footer";
function App() {

  return (
    <>
      <Header></Header>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/courses' element={<Courses/>}/>
        <Route path='/trainers' element={<Trainers/>}/>
      </Routes>
      <Footer></Footer>
    </>
  );
}

export default App;
