import {BrowserRouter as Router } from 'react-router-dom';
import Header from './components/Header/Header.jsx';
import Main from './components/Main/Main.jsx'
import Footer from './components/Footer/Footer.jsx'
import Hero from './components/Hero/Hero.jsx'


import './style/App.css';


function App() {
  return (    
    <Router>
      <div className='app'>      
        <Hero/>
        <Header />
        <Main />
        <Footer />
        
      </div>
    </Router>
  );
};

export default App;