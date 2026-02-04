import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { ProductCard } from './components/ProductCard'

function App() {

  const products = [
    {
      name: "Iphone 17",
      description: "Awsome product!"
    },
    {
      name: "MacBook Pro M5",
      description: "Great for developers"
    },
    {
      name: "Ipad Mini",
      description: "Great for students"
    },
    {
      name: "Apple Pencil Gen 2",
      description: "Great for Designers"
    },
    {
      name: "Apple Watch Series 9",
      description: "Great for Gym Rats"
    },
    {
      name: "Apple Vision",
      description: "Great for Gamers"
    }
  ]

  return (
    <>
      <main className='container m-5'>
        <h1>Products</h1>

        <div className='row g-4'>
          {
            products.map((item, pos) => (
              <div className='col-12 col-lg-6'>
                <ProductCard title={item.name} description={item.description}/>
              </div>
            ))
          }
        </div>

      </main>
    </>
  )
}

export default App
