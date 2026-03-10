import React from 'react'
import Hero from '../Components/Hero'
import FeaturedProducts from '../Components/FeaturedProducts'
import LatestProducts from '../Components/LatestProducts'
import ShopexOffer from '../Components/ShopexOffer'
import UniqueFeatures from '../Components/UniqueFeatures'
import TrendingProducts from '../Components/TrendingProducts'
import DiscountItem from '../Components/DiscountItem'
import TopCategories from '../Components/TopCategories'
import Logos from '../Components/Logos'
import LatestBlog from '../Components/LatestBlog'

function Home() {
    return (
        <>
            <Hero />
            <FeaturedProducts />
            <LatestProducts />
            <ShopexOffer />
            <UniqueFeatures />
            <TrendingProducts />
            <DiscountItem />
            <TopCategories />
            <Logos />
            <LatestBlog />
        </>
    )
}

export default Home
