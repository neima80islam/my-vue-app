import React, { use } from 'react';
import DataCom from './DataCom';
import Container from './Contener';

const PromisData = ({promisDataes}) => {
    const promis = use(promisDataes);
    console.log(PromisData);
    return (
      <Container>
        <div className=''>
            <h2 className='text-2xl text-slate-900 mb-4 font-semibold'>Customer Tickets</h2>
          <div className='grid grid-cols-2 gap-3'>
          {
            promis.map( promes => <DataCom key={promes.id} promes={promes}></DataCom>)
            }
          </div>

          <div className='border'>

          </div>
        </div>
        </Container>
    );
};

export default PromisData;