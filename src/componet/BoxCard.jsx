import React from 'react';
import Container from './Contener';

const BoxCard = () => {
    return (
        <div>
        
        <div className="grid grid-cols-2 gap-[20px] my-[50px] px-[50px]">
          <div className="rounded-md p-7 text-white h-[250px] bg-gray-600 flex flex-col items-center justify-center bg-linear-to-r from-blue-600 to-purple-600 ">
            <div className='relative top-0 left-0 z-10'>
              {/* <img src="../img/vector1.png" alt="" /> */}
            </div>
            <h2 className="font-bold text-[35px]">In-Progress</h2>
            <h3 className="font-semibold text-[35px]"> 0 </h3>
          </div>
          <div className="rounded-md p-7 text-white h-[250px] bg-linear-to-r from-green-600 to-blue-500  flex flex-col items-center justify-center">
      
          <h2 className="font-bold text-[35px]">Resolved</h2>
            <h3 className="font-semibold text-[35px]"> 0 </h3>
          </div>
          
        </div>

        
        </div>
    );
};

export default BoxCard;