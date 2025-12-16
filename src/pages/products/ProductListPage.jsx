import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { fetchProducts, deleteProduct } from '../../features/products/productsSlice'
import Button from '../../components/ui/Button'

const ProductListPage = () => {
  const dispatch = useDispatch()
  const { items, status, error } = useSelector((state) => state.products)

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts())
    }
  }, [status, dispatch])

  const handleDelete = (id) => {
    if (window.confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
      dispatch(deleteProduct(id))
    }
  }

  const formatPrice = (price) => {
    if (price === undefined || price === null) return '--'
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 2,
    }).format(price)
  }

  const totalLabel = status === 'succeeded' ? `${items.length} products` : ''

  return (
    <div className="page-products">
      <div className="page-header">
        <div>
          <h1>Products</h1>
          {totalLabel && <div className="badge">{totalLabel}</div>}
        </div>
        <Link to="/products/new">
          <Button>New Product</Button>
        </Link>
      </div>

      {status === 'loading' && <p>Loading...</p>}
      {status === 'failed' && <p className="error-text">{error}</p>}

      {status === 'succeeded' && (
        <div className="data-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((product) => (
                <tr key={product.id}>
                  <td>#{product.id}</td>
                  <td>{product.name}</td>
                  <td>{formatPrice(product.price)}</td>
                  <td>
                    <div className="table-actions">
                      <Link to={`/products/${product.id}`} className="link-ghost">
                        View
                      </Link>
                      <Link to={`/products/${product.id}/edit`} className="link-ghost">
                        Edit
                      </Link>
                      <button className="link-danger" onClick={() => handleDelete(product.id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default ProductListPage
