import React from 'react'
import Button from '../Button/Button'
import FreshFruits from '../../assets/fresh-fruits.png'

const Discount = () => {
    return (
        <section className="bg-zinc-100 overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-10 md:py-16 relative min-h-[400px] flex flex-col md:flex-row items-center justify-between">

                {/* Left Content */}
                <div className="flex flex-col md:flex-row items-center md:items-center gap-6 md:gap-8 z-10 w-full md:w-auto">

                    <span className="text-6xl md:text-9xl text-orange-500 font-bold md:-rotate-90 leading-none">
                        20%
                    </span>

                    <div className="max-w-[700px] text-center md:text-left">
                        <h3 className="text-4xl md:text-7xl font-bold text-zinc-800 leading-tight">
                            First Order Discount!
                        </h3>

                        <p className="text-zinc-600 my-5 md:my-6 text-base md:text-lg">
                            Enjoy an exclusive first order discount on our grocery website!
                            Shop fresh essentials and save big on your first purchase.
                            Fast delivery and quality guaranteed.
                        </p>

                        <div className="flex justify-center md:justify-start">
                            <Button content="Get A Discount" />
                        </div>
                    </div>
                </div>

                {/* Right Image */}
                <div className="hidden relative md:absolute right-0 top-0 h-[250px] md:h-full mt-8 md:mt-0 flex items-center justify-center w-full md:w-auto">
                    <img
                        src={FreshFruits}
                        alt="Fresh Fruits"
                        className="h-full w-auto object-contain"
                    />
                </div>

            </div>
        </section>
    )
}

export default Discount