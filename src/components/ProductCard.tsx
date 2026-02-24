import React from 'react';
import { ShoppingBag } from 'lucide-react';

export interface Product {
  id: number;
  name: string;
  description: string;
  image_url: string;
  price: number;
  quantity: number;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
      <div className="aspect-w-16 aspect-h-9 bg-gray-100">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="object-cover w-full h-48"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-full h-48 flex items-center justify-center bg-gray-50 text-gray-400">
            <ShoppingBag className="h-12 w-12 opacity-20" />
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">{product.name}</h3>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
            ${product.price.toFixed(2)}
          </span>
        </div>
        <p className="mt-2 text-sm text-gray-500 line-clamp-2">{product.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs font-medium text-gray-500">
            Stock: {product.quantity}
          </span>
          <button className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
