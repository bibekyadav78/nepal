import React from 'react'
import './index.css'
import npl from "./assets/npl.jpg";
import bibek from "./assets/bibek.jpg";
import car from "./assets/car.jpg";
import bike from "./assets/bike.webp";

function App() {
  return (
    <div className='flex flex-col min-h-screen'>

      <div className='bg-red-500 flex justify-between items-center p-6 h-[20vh] w-full'>
        <img src={npl} alt="Nepal" className="w-20 h-20 rounded-full" />
        <img src={bibek} alt="Bibek" className="w-20 h-20 rounded-full" />
      </div>
      <div className='flex flex-justify-center items-center bg-orange-500 flex-grow flex-col'>
        <div className='flex flex-justify-center items-center bg-red-500 flex-grow mt-5 flex-col'>

          <h1 className='text-6x1 font-bold text-white mt-4'> Name: bibek yadav</h1>
          <h1 className='text-6x1 font-bold text-white mt-4'>Address: kalaiya Bara Nepal</h1>
          <h1 className='text-6x1 font-bold text-white mt-4'>Occupation: student</h1>
          <h1 className='text-6x1 font-bold text-white mt-4'>contact: 9844530369</h1>
        </div>
      </div>
      <div className="bg-red-500 flex justify-between item-center p-6 h-6[20vh] w-full">
        <img src={car} alt="Car" className="w-20 h-20 rounded-full" />
        <img src={bike} alt="Bike" className="w-20 h-20 rounded-full " />
      </div>
    </div>
  );
};

export default App;