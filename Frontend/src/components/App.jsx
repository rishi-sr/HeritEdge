import './App.scss';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import About from "./pages/About/About";
import Login from './pages/LoginSignup/Login';
import Signup from './pages/LoginSignup/Signup';
import Home from './pages/home/Home';
import Delhitourism from './pages/delhi/DelhiTourism/Delhitourism';
import PageNotFound from './pages/pagenotfound/PageNotFound';
import Delhifestival from './pages/delhi/delhifestival/Delhifestival';
import Delhifood from './pages/delhi/delhifood/Delhifood';
import ContactUs from './pages/ContactUs/ContactUs';
import Map from './pages/map/Map';
import ScrollToTop from './pages/scrolltotop/ScrollToTop';
import ScrollProgressBar from './pages/ScrollProgressBar/ScrollProgressBar';
import DelhiDance from './pages/delhi/delhi-dance/DelhiDance';
import HistoryInd from './pages/History/HistoryInd';
import Dance from './pages/dance/Dance';
import WelcoePage from './pages/welcomepage/WelcomePage';
import Dress from './pages/dress/Dress'


function App() {
  return (
    <>
    <Router> 
      <ScrollToTop/> 
      <ScrollProgressBar/>
      <Routes>
        <Route path="/" element={<Home/>} /> 
        <Route path="/about" element={<About />} /> 
        <Route path="/login" element={<Login/>} /> 
        <Route path="/register" element={<Signup/>} /> 
        <Route path="/delhi-tourism" element={<Delhitourism/>} /> 
        <Route path="/delhi-festival" element={<Delhifestival/>} /> 
        <Route path="/delhi-food" element={<Delhifood/>} /> 
        <Route path="*" element={<PageNotFound/>} /> 
        <Route path="/contact-us" element={<ContactUs/>} /> 
        <Route path="/map" element={<Map/>} /> 
        <Route path="/delhi-dance" element={<DelhiDance/>} />
        <Route path="/signup" element={<Signup/>} />
        <Route path="/map" element={<Map/>} />
        <Route path="/history" element={<HistoryInd/>} />
        <Route path="/dance" element={<Dance/>} />
        <Route path="/welcome" element={<WelcoePage/>} />
        <Route path="/dress" element={<Dress/>} />








      </Routes>
    </Router>
    </>
  );
}

export default App;
