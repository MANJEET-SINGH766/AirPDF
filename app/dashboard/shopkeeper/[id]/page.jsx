"use server"
import React from 'react'
import { getorders } from '../../../../actions/shopkeeper'
import Shopinfo from './_components/shopinfo'


const page = async() => {
  const orders=await getorders();
  return (
    <div>
       <Shopinfo orders={orders}/>
    </div>
  )
}

export default page
