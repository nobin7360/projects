
import { Suspense } from 'react'
import './App.css'
import DaisyNav from './components/DaisyNav/DaisyNav'

import Navbar from './components/Navbar/Navbar'
import PricingOption from './components/pricingOption/PricingOption'
import LineCharts from './components/LineCharts/LineCharts'

const fetchPricing=fetch('pricing.json').then(res=>res.json())

function App() {




  return (
    <>
    <header>
      <Navbar></Navbar>
      {/* <DaisyNav></DaisyNav> */}
    </header>
    <main>
      <Suspense fallback={<div>Loading...</div>}>
        <PricingOption fetchPricing={fetchPricing}></PricingOption>
      </Suspense>
      <LineCharts></LineCharts>
    </main>
    
    </>
  )
}

export default App
