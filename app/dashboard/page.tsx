'use client'

import { useState, useEffect } from 'react' // ✅ Agregar useEffect aquí
import { ProductsTable } from '@/components/products/ProductsTable'
import { OrdersTable } from '@/components/order/OrderTable'
import { Button } from '@/components/ui/button'
import { Product } from '@/lib/supabase/supabase.config' // ✅ Importar el tipo Product

type Tab = 'products' | 'orders' | 'stock'

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<Tab>('products')

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Dashboard de la Tienda</h1>
      </div>

      <div className="border-b">
        <nav className="-mb-px flex space-x-8">
          <Button
            variant={activeTab === 'products' ? 'default' : 'ghost'}
            onClick={() => setActiveTab('products')}
          >
            Productos
          </Button>
          <Button
            variant={activeTab === 'orders' ? 'default' : 'ghost'}
            onClick={() => setActiveTab('orders')}
          >
            Pedidos
          </Button>
          <Button
            variant={activeTab === 'stock' ? 'default' : 'ghost'}
            onClick={() => setActiveTab('stock')}
          >
            Stock
          </Button>
        </nav>
      </div>

      <div>
        {activeTab === 'products' && <ProductsTable />}
        {activeTab === 'orders' && <OrdersTable />}
        {activeTab === 'stock' && <StockView />}
      </div>
    </div>
  )
}

// Componente simple para visualización de stock
function StockView() {
  const [products, setProducts] = useState<Product[]>([]) // ✅ Cambiar any[] por Product[]
  const [loading, setLoading] = useState(true)

  const fetchProducts = async () => {
    try {
      const { supabase } = await import('@/lib/supabase/supabase.config')
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('stock', { ascending: true })

      if (error) throw error
      setProducts(data || [])
    } catch (error: unknown) { // ✅ Cambiar any por unknown
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  if (loading) return <div>Cargando stock...</div>

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Gestión de Stock</h2>
      <div className="grid gap-4">
        {products.map(product => (
          <div key={product.id} className="flex justify-between items-center p-4 border rounded-lg">
            <div>
              <h3 className="font-semibold">{product.name}</h3>
              <p className="text-sm text-gray-600">{product.category}</p>
            </div>
            <div className="text-right">
              <div className={`text-lg font-bold ${
                product.stock === 0 ? 'text-red-600' : 
                product.stock < 10 ? 'text-orange-600' : 'text-green-600'
              }`}>
                {product.stock} unidades
              </div>
              {product.stock === 0 && (
                <div className="text-sm text-red-600">¡Stock agotado!</div>
              )}
              {product.stock > 0 && product.stock < 10 && (
                <div className="text-sm text-orange-600">Stock bajo</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
