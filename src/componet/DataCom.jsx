import React from 'react';
import Container from './Contener';

const DataCom = ({promes}) => {
    console.log(promes);
    return (
        
        <div  className='bg-white shadow-lg text-black p-4 rounded-2xl'>
           <div className='flex justify-between'>

           <h2 className='font-semibold text-[28px]'>customer : {promes.customer}</h2>
        
            
           <span className={`font-semibold py-1 px-2 shadow rounded ${
            promes.priority == "High" ? 'text-yellow-500 bg-yellow-100': 'text-green-500 bg-green-100'

           }`}>
               {promes.status}
           </span>
           

           </div>
            <p className='text-[20px]'> description : {promes.description} </p>
            <p>createdAt : {promes.createdAt} </p>
        </div>
        
    );
};

export default DataCom;