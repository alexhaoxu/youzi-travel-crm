export interface Customer {
  id: string
  name: string
  phone: string
  email?: string
  company?: string
  source: string
  status: 'potential' | 'contacted' | 'negotiating' | 'closed' | 'lost'
  followUpDate?: string
  remark?: string
  createdAt: string
  updatedAt: string
}

export interface Lead {
  id: string
  name: string
  phone: string
  source: string
  product?: string
  budget?: number
  status: 'new' | 'assigned' | 'contacted' | 'qualified' | 'converted' | 'rejected'
  assigneeId?: string
  assigneeName?: string
  remark?: string
  createdAt: string
  updatedAt: string
}

export interface Contract {
  id: string
  customerId: string
  customerName: string
  productName: string
  amount: number
  discount?: number
  totalAmount: number
  status: 'draft' | 'pending' | 'signed' | 'executing' | 'completed' | 'cancelled'
  signDate?: string
  startDate?: string
  endDate?: string
  remark?: string
  createdAt: string
  updatedAt: string
}

export interface Accounting {
  id: string
  type: 'income' | 'expense'
  category: string
  amount: number
  description?: string
  receiptUrl?: string
  date: string
  createdAt: string
}

export interface Employee {
  id: string
  name: string
  phone: string
  position: string
  department: string
  baseSalary: number
  commissionRate: number
  createdAt: string
  updatedAt: string
}

export interface Salary {
  id: string
  employeeId: string
  employeeName: string
  month: string
  baseSalary: number
  commission: number
  bonus?: number
  deduction?: number
  total: number
  status: 'calculated' | 'paid' | 'pending'
  createdAt: string
  updatedAt: string
}

export interface Supplier {
  id: string
  name: string
  contact: string
  phone: string
  bankAccount?: string
  status: 'active' | 'inactive'
  createdAt: string
  updatedAt: string
}

export interface SupplierBill {
  id: string
  supplierId: string
  supplierName: string
  amount: number
  dueDate: string
  status: 'unpaid' | 'partial' | 'paid'
  paidAmount: number
  remark?: string
  createdAt: string
  updatedAt: string
}

export interface CustomerPay {
  id: string
  customerId: string
  customerName: string
  contractId?: string
  amount: number
  paidAmount: number
  dueDate: string
  status: 'unpaid' | 'partial' | 'paid'
  remark?: string
  createdAt: string
  updatedAt: string
}

export interface DashboardStats {
  totalCustomers: number
  newCustomers: number
  totalRevenue: number
  pendingPayments: number
  pendingBills: number
  monthlyProfit: number
}
