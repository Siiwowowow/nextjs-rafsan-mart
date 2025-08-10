import dbConnect, { collectionNameObj } from '@/lib/mongodb'
import ProductCard from './Component/productCard'
import React from 'react'

export default async function AllProducts() {
  const allProduct = dbConnect(collectionNameObj.productCollection);
  const products = await allProduct.find({}).toArray();
  return (
    <div>
      <h1 className='text-4xl ml-12'>All Products</h1>
      <ProductCard products={products} />
    </div>
  )
}
