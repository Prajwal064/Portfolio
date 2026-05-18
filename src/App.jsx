// import React from 'react'
// import LandingPage from './pages/FirstPage'

// const App = () => {
//   return (
//     <div className='text-green-800 bg-blue-950'>
//       <LandingPage/>
//     </div>
//   )
// }

// export default App

import React from "react";
import Top from "./components/Top";
import Navbar from "./components/Navbar";
import Middle from "./components/Middle";
import About from "./components/About";
import Section from "./components/Section";
import Section1 from "./components/Section1";
import Latest from "./components/Latest";


const App = () => {
  return (
    <div>
      <Top />
      <Navbar />
      <Middle />
      <About/>
      <Section/>
      <Section1/>
      <Latest/>
       </div>
  );
};

export default App;
