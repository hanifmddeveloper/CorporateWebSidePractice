import React, { useContext, useState } from 'react'
 import Container from "../components/Container"
 import { Link } from 'react-router'
import { ApiData } from '../components/ContextApi'
import Pagination from '../components/Pagination'
import { ImListNumbered } from "react-icons/im";
import { FaBorderAll } from "react-icons/fa6";



const Product = () => {
let info = useContext(ApiData)
 console.log(info);
 let [perPage, setPerPage] = useState(6)
  let [currentPage, setCurrentPage] = useState(1)
  let[categoryp,setCategoryp] = useState([])
  let [filterShow,setFilterShow] = useState([])
  let lastPage = perPage * currentPage
  let firstPage = lastPage - perPage
  let allPage = info.slice(firstPage,lastPage)
 console.log(allPage);
let pageNumber = []
  for(let i=0; i< Math.ceil(info.length / perPage);i++){
   pageNumber.push(i)
  }
// console.log(pageNumber); 
let paginate =(index)=>{
  setCurrentPage(index+1);
  
}

let next =()=>{
  if(currentPage < pageNumber.length){
    setCurrentPage((state)=>state+1)
  }
  
}
let previous =()=>{
  if(currentPage > 1){
  setCurrentPage((state)=>state-1)
}
}

  return (
    <section>
        <Container>
        <div className='py-10' >
        <h2 className='font-dm text-[49px] text-[#262626] font-bold' >Products</h2>
        <p><Link to="/">Home</Link> / <Link to="/product">Product</Link></p>
        </div>
        <div className="flex justify-between " >
         <div className='w-[25%]' >
          <h2>Shop by Category</h2>
          </div>
          <div className='w-[25%]' >
          <div className='' >
            <div className="flex gap-3" >
            <ImListNumbered /> 
            <FaBorderAll />
             </div>
          </div>
          </div>
          <div className='w-[25%]' >
          <div className='' ><h5>Sort by:</h5>
          </div>
          </div>
          <div className='w-[25%]' >
          <div className='' ><h5>Show:</h5>
          </div>
         </div>
         </div> 
         <Pagination pageNumber={pageNumber} paginate={paginate} next={next} previous={previous} currentPage={currentPage}/>
          <p>Products from 1 to 12 of 80</p>
          
        </Container>
    </section>
  )
}

export default Product