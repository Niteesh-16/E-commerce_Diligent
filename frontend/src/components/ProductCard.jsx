import React from 'react'
import { Link } from 'react-router-dom'
import { EditIcon, Trash2Icon } from 'lucide-react'
import { useProductStore } from '../store/useProductStore'
import { useCartStore } from '../store/useCartStore'

export default function ProductCard({ product }) {
    const {deleteProduct} =useProductStore();
    const { addToCart, removeFromCart } = useCartStore();

  return (
    <div className="card bg-base-100 shadow-md hover:shadow-lg transition duration-300 w-72">
      {/* IMAGE */}
      <figure className="relative pt-[56.25%]">
        <img
          src={product.image}
          alt={product.name}
          className="absolute top-0 left-0 w-full h-full object-cover rounded-t-md"
        />
      </figure>

      {/* CONTENT */}
      <div className="card-body p-4">
        <h2 className="text-base font-medium">{product.name}</h2>
        <p className="text-lg font-bold text-primary">${Number(product.price).toFixed(2)}</p>

        {/* ACTIONS */}
        <div className="card-actions justify-between mt-3 gap-2">
          <button className="btn btn-xs btn-primary" onClick={() => addToCart(product.id)}>
            Add to Cart
          </button>
          <button className="btn btn-xs" onClick={() => removeFromCart(product.id)}>
            Remove
          </button>
          <Link to={`/products/${product.id}`} className="btn btn-xs btn-info btn-outline">
            <EditIcon className="size-3" />
          </Link>
          <button className="btn btn-xs btn-error btn-outline" onClick={() => {deleteProduct(product.id)}}>
            <Trash2Icon className="size-3" />
          </button>
        </div>
      </div>
    </div>
  )
}
