import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Tipos para TypeScript
export type Product = {
  id: string
  name: string
  description: string
  price: number
  stock: number
  category: string
  created_at: string
}

export type Order = {
  id: string
  customer_name: string
  customer_email: string
  total_amount: number
  status: 'pending' | 'completed' | 'cancelled'
  items: OrderItem[]
  created_at: string
}

export type OrderItem = {
  id: string
  order_id: string
  product_id: string
  quantity: number
  price: number
  product: Product
}
