import React from 'react'
import Heading from '../Heading/Heading'
import { FaHeart, FaLeaf, FaShieldDog } from 'react-icons/fa6'
import { FaShieldAlt } from 'react-icons/fa'
import Basket from '../../assets/basket-full-vegetables.png'

const Values = () => {
    const leftValues = value.slice(0, 2).map(item => {
        return (
            <div key={item.id} className="flex  md:flex-row-reverse items-center gap-7 ">

                <div className="">
                    <span className="flex justify-center items-center text-3xl text-white bg-gradient-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full">{item.icon}</span>
                </div>

                <div className="md:text-right ">
                    <h3 className="text-zinc-800 text-3xl font-bold">{item.tittle}</h3>
                    <p className="text-zinc-600 mt-2">{item.description}</p>
                </div>
            </div>
        )
    })

    const rightValues = value.slice(2).map(item => {
        return (
            <div key={item.id} className="flex items-center gap-7 ">

                <div className="">
                    <span className="flex justify-center items-center text-3xl text-white bg-gradient-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full">{item.icon}</span>
                </div>

                <div className="">
                    <h3 className="text-zinc-800 text-3xl font-bold">{item.tittle}</h3>
                    <p className="text-zinc-600 mt-2">{item.description}</p>
                </div>
            </div>
        )
    })



    return (
        <section>
            <div className="max-w-[1400px] mx-auto md:px-10 py-20 px-5">
                <Heading highlight="Our" heading="Values" />

                <div className="flex md:flex-row gap-15 flex-col md:gap-5 mt-15">

                    {/* Left Values */}

                    <div className="w-full md:w-1/3 flex flex-col gap-10 md:justify-between">
                        {leftValues}
                    </div>

                    <div className="md:flex w-1/2 hidden">
                        <img src={Basket} />
                    </div>

                    {/* Right Values */}
                    <div className="md:min-h-100 gap-15 flex flex-col justify-between">
                        {rightValues}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Values



const value = [

    {
        id: 1,
        tittle: "Trust",
        description: "It is a long established fact that a reader will be distracted by the readable.",
        icon: <FaHeart />,
    },
    {
        id: 2,
        tittle: "Always Fresh",
        description: "It is a long established fact that a reader will be distracted by the readable.",
        icon: <FaLeaf />,
    },
    {
        id: 3,
        tittle: "Food Safety",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
        icon: <FaShieldAlt />,
    },
    {
        id: 4,
        tittle: "100% Organic",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
        icon: <FaShieldDog />,
    },


]