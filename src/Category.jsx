import React from 'react'

const Category = ({finalCategory,setCatName}) => {
 
  const cat=finalCategory.map((v,i)=>{
    
    return(
    <li onClick={()=>setCatName(v)} key={i} className='bg-[#ccc] p-[7px] cursor-pointer text-[20px] font-serif font-[600] mb-2'>{v}</li>
    )
  })

  return (
    <div>
        <h3 className='text-[25px] font-[900] p-[10px]'>Product Category</h3>
        <ul> 
          {cat}
        </ul>
    </div>
  )
}

export default Category;