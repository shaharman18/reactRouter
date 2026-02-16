import React from 'react'
import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import axios from 'axios'
import Loadin from './Loadin'

const SingleProduct = () => {
    const { id } = useParams()
    console.log(id)
    const [isloading, setisloading] = useState(false)
    const [singlepro, setsinglepro] = useState({});

    useEffect(() => {

        async function getData() {
            try {
                setisloading(true)
                const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
                setsinglepro(response.data);
                console.log(response.data)
                setTimeout(() => {
                    setisloading(false)
                }, 2000);


            } catch (error) {
                console.error(error);
            }
        }

        getData();

    }, []);
    if (isloading) return <Loadin />
    return (

        <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-6">
            <div className="max-w-6xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 animate-fadeIn">

           
                <div className="flex items-center justify-center bg-gray-50 p-8">
                    <img
                        src={singlepro.image}
                        alt={singlepro.title}
                        className="max-h-[450px] object-contain transition-transform duration-500 hover:scale-105"
                    />
                </div>

            
                <div className="p-8 flex flex-col justify-between">
                    <div className="space-y-4">
                        <p className="text-sm uppercase tracking-widest text-gray-500">
                            {singlepro.category}
                        </p>

                        <h1 className="text-3xl font-bold text-gray-900 leading-tight">
                            {singlepro.title}
                        </h1>

                        <div className="flex items-center gap-2">
                            <span className="text-yellow-500 text-lg">
                                ⭐ {singlepro.rating?.rate}
                            </span>
                            <span className="text-gray-500 text-sm">
                                ({singlepro.rating?.count} reviews)
                            </span>
                        </div>


                        <p className="text-gray-600 leading-relaxed">
                            {singlepro.description}
                        </p>
                    </div>

         
                    <div className="mt-8 flex items-center justify-between">
                        <span className="text-3xl font-bold text-gray-900">
                            ${singlepro.price}
                        </span>

                        <button className="px-6 py-3 bg-black text-white rounded-xl font-semibold
          transition-all duration-300 hover:bg-gray-800 hover:scale-105 active:scale-95">
                            Add to Cart
                        </button>
                    </div>
                </div>

            </div>
        </div>





    )
}

export default SingleProduct
