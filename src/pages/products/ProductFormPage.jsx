import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import { productService } from '../../services/productService'
import { createProduct, updateProduct } from '../../features/products/productsSlice'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'

const ProductFormPage = () => {
  const { productId } = useParams()
  const isEdit = Boolean(productId)

  const [form, setForm] = useState({
    name: '',
    price: '',
    description: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const dispatch = useDispatch()
  const navigate = useNavigate()

  // Nếu edit → load data từ API
  useEffect(() => {
    if (!isEdit) return
    ;(async () => {
      setLoading(true)
      try {
        const data = await productService.getProductById(productId)
        setForm({
          name: data.name ?? '',
          price: data.price ?? '',
          description: data.description ?? '',
        })
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    })()
  }, [isEdit, productId])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      if (isEdit) {
        await dispatch(
          updateProduct({
            id: productId,
            data: {
              ...form,
              price: Number(form.price),
            },
          })
        ).unwrap()
      } else {
        await dispatch(
          createProduct({
            ...form,
            price: Number(form.price),
          })
        ).unwrap()
      }
      navigate('/products')
    } catch (err) {
      setError(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-lg border bg-white p-4 max-w-lg">
      <h1 className="mb-4 text-lg font-semibold">
        {isEdit ? 'Edit Product' : 'New Product'}
      </h1>

      {error && <p className="mb-2 text-sm text-red-600">{String(error)}</p>}
      {loading && isEdit && <p className="mb-2 text-sm">Loading...</p>}

      <form className="space-y-3" onSubmit={handleSubmit}>
        <Input
          label="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
        />
        <Input
          label="Price"
          name="price"
          type="number"
          value={form.price}
          onChange={handleChange}
        />
        <Input
          label="Description"
          name="description"
          value={form.description}
          onChange={handleChange}
        />
        <div className="flex gap-2">
          <Button type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Save'}
          </Button>
          <Button
            type="button"
            className="bg-slate-200 text-slate-900 hover:bg-slate-300"
            onClick={() => navigate('/products')}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}

export default ProductFormPage
