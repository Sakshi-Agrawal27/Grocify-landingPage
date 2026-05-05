import React from 'react'
import { FaHeart, FaPlus } from 'react-icons/fa'
import Button from '../Button/Button'

const Cards = ({ image, name, price }) => {
    return (
        <div className="bg-zinc-100 rounded-xl p-5 cursor-pointer">
            {/* Card Icons */}
            <div className="flex justify-between">

                <span className="text-3xl text-zinc-300 " >
                    <FaHeart />
                </span>

                <button className="bg-gradient-to-b from-orange-400 to-orange-500 text-white text-xl px-4 py-3 rounded-lg ">
                    <FaPlus />
                </button>

            </div>

            {/* Card Image */}
            <div className="w-full h-50 ">
                <img
                    src={image}
                    alt={name}
                    loading="lazy"
                    className='mx-auto w-full h-full object-contain transition-all duration-500'
                />
            </div>

            {/* Card Content */}
            <div className="text-center">
                <h3 className="text-2xl font-semibold">{name}</h3>
                <p className="text-2xl font-semibold mt-3 mb-4">${price.toFixed(2)}</p>
                <Button content="Shop Now" />
            </div>


        </div>
    )
}

export default Cards