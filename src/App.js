// import logo from './logo.s';
import './App.css';
import NavBar from './Components/NavBar';
import Home from './Pages/Home';
import About from './Pages/About';
import Students from './Pages/Students';
import Courses from './Pages/Courses';
import Contact from './Pages/Contact';
import { BrowserRouter,Route,Routes } from 'react-router-dom';


function App() {
  return (
    <div className="App">
    <NavBar/>
    <BrowserRouter>
    <Routes>
      <Route path='/home'element={<Home/>}/>
       <Route path='/about'element={<About/>}/> 
        <Route path='/students'element={<Students/>}/>
         <Route path='/courses'element={<Courses/>}/>
          <Route path='/contact'element={<Contact/>}/>
    </Routes>
    </BrowserRouter>
    </div>
  );
}

export default App;
