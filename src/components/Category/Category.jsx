import React from 'react'
import Heading from '../Heading/Heading'
import FruitsCart from '../../assets/fruits-and-veggies.png'
import DairyCart from '../../assets/dairy-and-eggs.png'
import SeaFoodCart from '../../assets/meat-and-seafood.png'
import { Link } from 'react-router-dom'

const Category = () => {

    const rendercards = category.map(card => {

        return (
            // Card
            <div key={card.id} className="flex-1 basis-[300px] ">

                {/* Card Imange */}
                <div className="w-full min-h-[30vh] relative -mb-10 ">
                    <img src={card.image} className="absolute bottom-0" />
                </div>

                {/* Card Content */}
                <div className="bg-zinc-100 pt-17 p-8 rounded-xl ">
                    <h3 className="text-zinc-800 text-3xl font-bold">{card.tittle}</h3>
                    <p className="text-zinc-600  mt-3 mb-6">{card.description}</p>
                    <Link to={card.path} className="bg-gradient-to-b from-orange-400 to-orange-500 text-white px-8 py-3  rounded-lg text-md md:text-lg hover:scale-105 hover:to-orange-600 transition-all duration-300 cursor-pointer">
                        See All
                    </Link>
                </div>


            </div>
        )
    })

    return (
        <section>
            <div className="py-20 max-w-[1400px] mx-auto gap-10">
                <Heading highlight="Shop" heading="by Category" />

                {/* Category Cards */}
                <div className="flex flex-wrap gap-10 md:mt-15 ">
                    {rendercards}
                </div>
            </div>
        </section>
    )
}

export default Category


const category = [

    {
        id: 1,
        tittle: "Fruits & Veggies",
        description: "Fresh, organic produce sourced daily from local farms. Explore a wide range of seasonal fruits and crisp vegetables.",
        image: FruitsCart,
        path: '/fruits'
    },

    {
        id: 2,
        tittle: "Dairy & Eggs",
        description: "Wholesome dairy products and free-range eggs. From creamy milk and yogurt to artisanal cheeses.",
        image: DairyCart,
        path: '/dairy',
    },

    {
        id: 3,
        tittle: "Meat & SeaFood",
        description: "High-quality, responsibly sourced meat and seafood. Choose from fresh cuts, marinated options, and more.",
        image: SeaFoodCart,
        path: '/seafood'
    }

]