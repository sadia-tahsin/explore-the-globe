

import { Suspense } from 'react'
import './App.css'
import Countries from './components/countries/Countries'
const countriesPromise = fetch("https://openapi.programming-hero.com/api/all")
  .then((res) => res.json())
 
function App() {
 
  return (
    <>
    <h1>Explore the World</h1>
     <Suspense fallback={<p>loading</p>}>
                <Countries promiseOfCountry={countriesPromise}></Countries>
      </Suspense>
   
    </>
  )
}

export default App
