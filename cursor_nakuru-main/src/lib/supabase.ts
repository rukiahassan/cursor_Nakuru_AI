import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          phone: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          phone?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          phone?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      expenses: {
        Row: {
          id: number
          user_id: string
          name: string
          quantity: number
          cost: number
          date: string
          created_at: string
        }
        Insert: {
          id?: number
          user_id: string
          name: string
          quantity: number
          cost: number
          date: string
          created_at?: string
        }
        Update: {
          id?: number
          user_id?: string
          name?: string
          quantity?: number
          cost?: number
          date?: string
          created_at?: string
        }
      }
      workers: {
        Row: {
          id: number
          user_id: string
          name: string
          role: string
          amount: number
          phone: string
          created_at: string
        }
        Insert: {
          id?: number
          user_id: string
          name: string
          role: string
          amount: number
          phone: string
          created_at?: string
        }
        Update: {
          id?: number
          user_id?: string
          name?: string
          role?: string
          amount?: number
          phone?: string
          created_at?: string
        }
      }
      transactions: {
        Row: {
          id: number
          user_id: string
          buyer_name: string
          amount: number
          date: string
          status: 'completed' | 'pending'
          created_at: string
        }
        Insert: {
          id?: number
          user_id: string
          buyer_name: string
          amount: number
          date: string
          status: 'completed' | 'pending'
          created_at?: string
        }
        Update: {
          id?: number
          user_id?: string
          buyer_name?: string
          amount?: number
          date?: string
          status?: 'completed' | 'pending'
          created_at?: string
        }
      }
    }
  }
}

