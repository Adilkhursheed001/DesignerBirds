
import { BrowserRouter ,Route, Routes} from 'react-router-dom';
import './App.css';
import Home from './Components/HomeComponent';
import HeaderComp from './Components/Header';
import LimraHeight from './Components/LimraHeights';
import Footer from './Components/footer';
import Freshgrow from './Components/FreshGrow';
import SiteMap from './Components/SiteMap';
import Work from './Components/Work';
import WorkType from './Components/Type of Work/TypeOfWork';
// import './limraheights.css';
import MoveToTop from './Components/AtTheTop';
function App() {

  

  return (
    
   
        <div className="app-container">
        <BrowserRouter>

            <MoveToTop/>
                
              <Routes>
                <Route path="/limraheights" element={<LimraHeight/>}/>
                <Route path="/" element={<Home/>}/>
                <Route path="/freshgrow" element={<Freshgrow/>}/>
                <Route path="/sitemap" element={<SiteMap/>}/>
                <Route path="/work" element={<Work/>}/>
                <Route path="/disciplines" element={<WorkType/>}/>
              </Routes>


          
              </BrowserRouter>
      </div>
   
  );
}

export default App;
