import React from 'react'
import Banner from '../Components/Banner'
import Categories from '../Components/Categories'
import BestSeller from '../Components/BestSeller'
import BottomBanner from '../Components/BottomBanner'
import NewsLetter from '../Components/NewsLetter'


const Home = () => {
  return (
    <div className='mt-10'>
   <Banner/>
   <Categories/>
   <BestSeller/>
   <BottomBanner/>
   <NewsLetter/>
   
    </div>
  )
}

export default Home