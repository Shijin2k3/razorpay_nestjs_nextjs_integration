import React from 'react'
import { toast } from 'react-toastify'
import axios from 'axios'
import { useNavigate } from 'react-router'

declare const Razorpay: any;


const ProductCard = ({ product }: any) => {

  if (!product) return null;

  const buyProduct=async()=>{
    try{
      const body={
        
        amount:product.price *82,
        currency:"INR",
        customer:{
          name:"john doe",
          email:"test@example.com",
          contact:"1234567890"
        },
        product:
          {
            name:product.title,
            description:product.description,
            amount:Math.floor((product.price * 82) * 100),
            quantity:1
          }
        
      }
      
      const response=await axios.post("http://localhost:3000/create-payment",body)
      const data = response.data;
      
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY,
        amount: data.order.amount,
        currency: data.order.currency,
        name: "Razorpay Integration",
        description: product.title,
        order_id: data.order.id,
        callback_url: 'http://localhost:3000/payment-success',
        prefill: {
          name: "John Doe",
          email: "john@example.com",
          contact: "9999444499"
        },
        theme: {
          color: "#000000"
        }
      }
    

      const rzp = new Razorpay(options);
      rzp.open();
    }
    catch(error){
      toast.error(error as any)
    }
  }

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-500 border border-gray-100 flex flex-col w-full max-w-[320px]">
      {/* Image Section */}
      <div className="relative aspect-square p-8 bg-white overflow-hidden group">
        <img
          src={product?.image}
          alt={product?.title}
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button className="bg-white/90 backdrop-blur-md p-2 rounded-full shadow-sm border border-gray-100 text-gray-400 hover:text-red-500">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6">
        <span className="text-[10px] font-black tracking-widest text-blue-500 uppercase mb-2 block opacity-70">
          {product?.category}
        </span>
        
        <h3 className="text-lg font-semibold text-gray-900 mb-3 truncate hover:text-blue-600 transition-colors pointer-events-none">
          {product?.title}
        </h3>

        <div className="flex items-center justify-between mt-6">
          <div className="flex flex-col">
            <p className="text-2xl font-black text-gray-900 tracking-tight">
              ₹{Math.floor(product.price * 82).toLocaleString()}
            </p>
          </div>
          
          <button onClick={buyProduct} className="bg-gray-900 text-white p-3 rounded-2xl hover:bg-blue-600 transition-all active:scale-95 shadow-lg shadow-gray-200">
            <p>Buy Now </p>
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard