import { useEffect, useState } from 'react'

import './App.css'
import Category from './Category'
import axios from 'axios'

function App() {
  
  let [finalCategory,setFinalCategory]=useState([]);
  let [finalProducts,setFinalProducts]=useState([]);
  let [catName,setCatName]=useState("");
 let [isloading,setIsLoading]=useState(false)
  let getCategory=()=>{
    
    axios.get('https://dummyjson.com/products/category-list')
    .then((res)=>res.data)
    .then((finalRes)=>{
    
      setFinalCategory(finalRes)
    })
  }
 

  let getProducts=()=>{
    axios.get('https://dummyjson.com/products')
    .then((prores)=>prores.data)
    .then((finalres)=>{
     
      setFinalProducts(finalres.products);
    })
  }

  useEffect(()=>{
    getCategory();
     getProducts();
  },[])

  useEffect(()=>{
    if(catName!==""){
     axios.get(`https://dummyjson.com/products/category/${catName}`)
    .then((prores)=>prores.data)
    .then((finalres)=>{
     
      setFinalProducts(finalres.products);
    })
    }
  },[catName])

  let Pitems=finalProducts.map((products,index)=>{
    return(
       <ProductItems key={index} pdata={products} />
    )
  })

  return (
   <>
    <div className='py-[40px]'>
      <div className='max-w-[1320px] mx-auto'>
       
        
        <h1 className='text-[40px] font-bold text-center mb-[30px]'>Our Products</h1>
        <div className='grid grid-cols-[30%_auto] gap-[20px]'>

          <div className='relative'> 
           <img  src="https://upload.wikimedia.org/wikipedia/commons/c/c7/Loading_2.gif?_=20170503175831" width={100} className={`absolute left-[50%]  ${isloading ? '' : 'hidden'}`} />
            <Category  finalCategory={finalCategory} setCatName={setCatName}/>
        </div>

        <div>
          <div className='grid grid-cols-3 gap-5'>
          
          {
          finalProducts.length>=1 ?
          Pitems
           :
           "No Products Found"
        }

             
          </div>
        </div>
      </div>

    </div>
    </div>
    </>
   
  )
}

export default App

function ProductItems({pdata}){
 
  return(
    <div className='shadow-lg text-center pb-4'>
              <img src={pdata.thumbnail} className='w-[100%] h-[220px]'></img>
              <h4>{pdata.title}</h4>
              <b>{pdata.price}</b>
            </div>
   )
}
