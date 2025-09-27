import { Suspense } from 'react'
import './App.css'
import BoxCard from './componet/BoxCard'
import Footer from './componet/Footer'
import Navber from './componet/Navber'
import PromisData from './componet/PromisData'

function App() {

  const promisDataes = fetch('../public/Data.json').then(res => res.json())
  console.log(promisDataes);

  return (
    <>
      <Navber> </Navber>

      <BoxCard></BoxCard>

      <Suspense fallback={<h3>Data Loding....</h3>}>
      <PromisData promisDataes={promisDataes} > </PromisData>
      </Suspense>

      <Footer> </Footer>
    </>
  )
}

export default App
