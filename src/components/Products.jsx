import axios from 'axios'
import { useEffect, useState } from 'react'
import Loadin from './Loadin';
import { useNavigate } from 'react-router-dom';


const Products = () => {
    const [datas, setDatas] = useState([]);
    const [isloading ,setisloading] = useState(false)
const navigate=useNavigate()
    useEffect(() => {
   
        async function getData() {
            try {
                setisloading(true)
                const response = await axios.get("https://fakestoreapi.com/products");
                setDatas(response.data);
                console.log(response.data)
                setTimeout(() => {
                   setisloading(false)  
                },2000 );
               
            } catch (error) {
                console.error(error);
            }
        }

        getData();

    }, []);
    if (isloading) return <Loadin />
    return (
        <div  className='bg-gray-400 min-h-[100vh] gap-x-4 grid grid-cols-2 grid-rows-4 md:grid-cols-4 lg:grid-rows-7 lg:grid-cols-7 p-4'>
            {datas.map((item) => (
                <div key={item.id} onClick={()=> navigate(`/products/${item.id}`)} className="bg-white w-45 h-70 shadow-2xl rounded-2xl transform-all duration-500 hover:scale-95 shadow-black flex flex-col items-center justify-between  p-2 m-2">
                    <p> {item.title}</p>
                    <img className=' h-30 w-30' src={item.image} />
                    <p>{item.price}</p>
                </div>
            ))}
        </div>
    );
}

export default Products;
