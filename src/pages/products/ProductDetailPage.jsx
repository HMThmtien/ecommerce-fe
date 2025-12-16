import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { productService } from '../../services/productService'

const ProductDetailPage = () => {
  const { productId } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await productService.getProductById(productId)
        setProduct(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [productId])

  if (loading) return <p>Loading...</p>
  if (error) return <p className="error-text">{error}</p>
  if (!product) return <p>Product not found</p>

  return (
    <div>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p>Price: {product.price}</p>
    </div>
  )
}

export default ProductDetailPage
