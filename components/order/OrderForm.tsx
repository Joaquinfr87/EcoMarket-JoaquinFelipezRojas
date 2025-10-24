'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Product, OrderItem } from '@/lib/supabase/supabase.config'

interface OrderFormProps {
  onSuccess: () => void
}

export function OrderForm({ onSuccess }: OrderFormProps) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [products, setProducts] = useState<Product[]>([])
  const [orderItems, setOrderItems] = useState<Array<OrderItem & { product: Product }>>([])
  const [customerData, setCustomerData] = useState({
    name: '',
    email: ''
  })

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const { supabase } = await import('@/lib/supabase/supabase.config')
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .gt('stock', 0)

      if (error) throw error
      setProducts(data || [])
    } catch (error) {
      console.error('Error fetching products:', error)
    }
  }

  const addProductToOrder = (product: Product) => {
    const existingItem = orderItems.find(item => item.product_id === product.id)
    
    if (existingItem) {
      setOrderItems(orderItems.map(item =>
        item.product_id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setOrderItems([...orderItems, {
        id: Math.random().toString(),
        product_id: product.id,
        product,
        quantity: 1,
        price: product.price,
        order_id: ''
      }])
    }
  }

  const removeProductFromOrder = (productId: string) => {
    setOrderItems(orderItems.filter(item => item.product_id !== productId))
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeProductFromOrder(productId)
      return
    }
    
    setOrderItems(orderItems.map(item =>
      item.product_id === productId
        ? { ...item, quantity }
        : item
    ))
  }

  const totalAmount = orderItems.reduce((total, item) => total + (item.quantity * item.price), 0)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const { supabase } = await import('@/lib/supabase/supabase.config')
      
      // Crear el pedido
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert([{
          customer_name: customerData.name,
          customer_email: customerData.email,
          total_amount: totalAmount,
          status: 'pending'
        }])
        .select()
        .single()

      if (orderError) throw orderError

      // Crear los items del pedido
      const orderItemsData = orderItems.map(item => ({
        order_id: order.id,
        product_id: item.product_id,
        quantity: item.quantity,
        price: item.price
      }))

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItemsData)

      if (itemsError) throw itemsError

      // Actualizar stock de productos
      for (const item of orderItems) {
        const { error: stockError } = await supabase
          .from('products')
          .update({ stock: item.product.stock - item.quantity })
          .eq('id', item.product_id)

        if (stockError) throw stockError
      }

      setOpen(false)
      setOrderItems([])
      setCustomerData({ name: '', email: '' })
      onSuccess()
    } catch (error) {
      console.error('Error creating order:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Nuevo Pedido</Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Nuevo Pedido</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="customerName">Nombre del Cliente</Label>
              <Input
                id="customerName"
                value={customerData.name}
                onChange={(e) => setCustomerData({ ...customerData, name: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="customerEmail">Email del Cliente</Label>
              <Input
                id="customerEmail"
                type="email"
                value={customerData.email}
                onChange={(e) => setCustomerData({ ...customerData, email: e.target.value })}
                required
              />
            </div>
          </div>

          <div>
            <Label>Productos Disponibles</Label>
            <div className="grid grid-cols-2 gap-2 mt-2 max-h-40 overflow-y-auto">
              {products.map(product => (
                <Button
                  key={product.id}
                  type="button"
                  variant="outline"
                  onClick={() => addProductToOrder(product)}
                  disabled={product.stock === 0}
                >
                  {product.name} (Stock: {product.stock})
                </Button>
              ))}
            </div>
          </div>

          <div>
            <Label>Productos en el Pedido</Label>
            <div className="space-y-2 mt-2">
              {orderItems.map(item => (
                <div key={item.product_id} className="flex justify-between items-center p-2 border rounded">
                  <span>{item.product.name}</span>
                  <div className="flex items-center space-x-2">
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                    >
                      -
                    </Button>
                    <span>{item.quantity}</span>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                      disabled={item.quantity >= item.product.stock}
                    >
                      +
                    </Button>
                    <span>${(item.quantity * item.price).toFixed(2)}</span>
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      onClick={() => removeProductFromOrder(item.product_id)}
                    >
                      Eliminar
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {orderItems.length > 0 && (
            <div className="border-t pt-4">
              <div className="flex justify-between items-center font-bold text-lg">
                <span>Total:</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
            </div>
          )}

          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button 
              type="submit" 
              disabled={loading || orderItems.length === 0 || !customerData.name || !customerData.email}
            >
              {loading ? 'Creando...' : 'Crear Pedido'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
