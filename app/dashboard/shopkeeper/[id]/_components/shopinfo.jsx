import React from 'react'

const Shopinfo = ({orders}) => {
  return (
    <div>
      {orders.map((item,index)=>{
      return  <p>{item.filePublicId}{item.colorMode}</p>
      })}
    </div>
  )
}

export default Shopinfo
