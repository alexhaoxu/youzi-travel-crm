import type { Customer, Lead, Contract, Accounting, Employee, Salary, Supplier, SupplierBill, CustomerPay, DashboardStats } from '@/types'

const mockCustomers: Customer[] = [
  { id: '1', name: '张三', phone: '13800138001', company: '北京科技有限公司', source: '官网', status: 'negotiating', followUpDate: '2026-05-15', remark: '有意向合作', createdAt: '2026-05-01', updatedAt: '2026-05-10' },
  { id: '2', name: '李四', phone: '13800138002', company: '上海贸易公司', source: '转介绍', status: 'contacted', followUpDate: '2026-05-18', remark: '', createdAt: '2026-05-05', updatedAt: '2026-05-12' },
  { id: '3', name: '王五', phone: '13800138003', company: '广州旅行社', source: '展会', status: 'closed', remark: '已签约', createdAt: '2026-04-20', updatedAt: '2026-05-08' },
  { id: '4', name: '赵六', phone: '13800138004', company: '深圳旅游集团', source: '地推', status: 'potential', remark: '待跟进', createdAt: '2026-05-10', updatedAt: '2026-05-10' },
  { id: '5', name: '钱七', phone: '13800138005', company: '杭州文旅公司', source: '线上广告', status: 'negotiating', followUpDate: '2026-05-16', remark: '预算充足', createdAt: '2026-05-08', updatedAt: '2026-05-11' },
]

const mockLeads: Lead[] = [
  { id: '1', name: '孙八', phone: '13800138006', source: '官网表单', product: '团队游', budget: 50000, status: 'new', remark: '', createdAt: '2026-05-13', updatedAt: '2026-05-13' },
  { id: '2', name: '周九', phone: '13800138007', source: '电话营销', product: '定制游', budget: 80000, status: 'assigned', assigneeId: '1', assigneeName: '销售A', remark: '客户需求明确', createdAt: '2026-05-12', updatedAt: '2026-05-13' },
  { id: '3', name: '吴十', phone: '13800138008', source: '转介绍', product: '商务考察', budget: 120000, status: 'qualified', assigneeId: '2', assigneeName: '销售B', remark: '已确认需求', createdAt: '2026-05-10', updatedAt: '2026-05-12' },
]

const mockContracts: Contract[] = [
  { id: '1', customerId: '3', customerName: '广州旅行社', productName: '云南7日游', amount: 100000, discount: 5, totalAmount: 95000, status: 'executing', signDate: '2026-05-01', startDate: '2026-06-01', endDate: '2026-06-07', remark: '', createdAt: '2026-05-01', updatedAt: '2026-05-01' },
  { id: '2', customerId: '1', customerName: '北京科技有限公司', productName: '团建旅游', amount: 60000, totalAmount: 60000, status: 'pending', remark: '等待审批', createdAt: '2026-05-10', updatedAt: '2026-05-10' },
]

const mockAccountings: Accounting[] = [
  { id: '1', type: 'income', category: '销售收入', amount: 95000, description: '广州旅行社团款', date: '2026-05-01', createdAt: '2026-05-01' },
  { id: '2', type: 'expense', category: '办公费', amount: 2000, description: '办公用品采购', date: '2026-05-02', createdAt: '2026-05-02' },
  { id: '3', type: 'expense', category: '差旅费', amount: 3500, description: '员工出差报销', date: '2026-05-05', createdAt: '2026-05-05' },
  { id: '4', type: 'income', category: '服务收入', amount: 30000, description: '定制服务费', date: '2026-05-08', createdAt: '2026-05-08' },
  { id: '5', type: 'expense', category: '房租', amount: 15000, description: '5月房租', date: '2026-05-10', createdAt: '2026-05-10' },
]

const mockEmployees: Employee[] = [
  { id: '1', name: '销售A', phone: '13900139001', position: '销售经理', department: '销售部', baseSalary: 8000, commissionRate: 0.05, createdAt: '2026-01-01', updatedAt: '2026-01-01' },
  { id: '2', name: '销售B', phone: '13900139002', position: '销售代表', department: '销售部', baseSalary: 5000, commissionRate: 0.03, createdAt: '2026-02-01', updatedAt: '2026-02-01' },
  { id: '3', name: '财务A', phone: '13900139003', position: '财务主管', department: '财务部', baseSalary: 7000, commissionRate: 0, createdAt: '2026-01-01', updatedAt: '2026-01-01' },
]

const mockSalaries: Salary[] = [
  { id: '1', employeeId: '1', employeeName: '销售A', month: '2026-04', baseSalary: 8000, commission: 4750, bonus: 1000, total: 13750, status: 'paid', createdAt: '2026-05-01', updatedAt: '2026-05-05' },
  { id: '2', employeeId: '2', employeeName: '销售B', month: '2026-04', baseSalary: 5000, commission: 1500, total: 6500, status: 'paid', createdAt: '2026-05-01', updatedAt: '2026-05-05' },
]

const mockSuppliers: Supplier[] = [
  { id: '1', name: '云南地接社', contact: '李经理', phone: '13700137001', bankAccount: '622202********1234', status: 'active', createdAt: '2026-01-01', updatedAt: '2026-01-01' },
  { id: '2', name: '酒店供应商', contact: '王总', phone: '13700137002', bankAccount: '622848********5678', status: 'active', createdAt: '2026-01-05', updatedAt: '2026-01-05' },
]

const mockSupplierBills: SupplierBill[] = [
  { id: '1', supplierId: '1', supplierName: '云南地接社', amount: 50000, dueDate: '2026-05-20', status: 'unpaid', paidAmount: 0, remark: '4月团款', createdAt: '2026-05-01', updatedAt: '2026-05-01' },
  { id: '2', supplierId: '2', supplierName: '酒店供应商', amount: 25000, dueDate: '2026-05-15', status: 'partial', paidAmount: 15000, remark: '5月酒店预订', createdAt: '2026-05-05', updatedAt: '2026-05-10' },
]

const mockCustomerPays: CustomerPay[] = [
  { id: '1', customerId: '1', customerName: '张三', contractId: '2', amount: 60000, paidAmount: 12000, dueDate: '2026-05-25', status: 'partial', remark: '预付款20%', createdAt: '2026-05-10', updatedAt: '2026-05-10' },
  { id: '2', customerId: '3', customerName: '王五', contractId: '1', amount: 95000, paidAmount: 95000, dueDate: '2026-05-01', status: 'paid', remark: '全额付清', createdAt: '2026-05-01', updatedAt: '2026-05-05' },
]

const mockStats: DashboardStats = {
  totalCustomers: 128,
  newCustomers: 15,
  totalRevenue: 285000,
  pendingPayments: 48000,
  pendingBills: 75000,
  monthlyProfit: 125000,
}

export const api = {
  customers: {
    list: () => Promise.resolve({ code: 0, data: mockCustomers }),
    get: (id: string) => Promise.resolve({ code: 0, data: mockCustomers.find(c => c.id === id) }),
    create: (data: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>) => Promise.resolve({ code: 0, data: { ...data, id: '6', createdAt: new Date().toISOString().split('T')[0], updatedAt: new Date().toISOString().split('T')[0] } }),
    update: (id: string, data: Partial<Customer>) => Promise.resolve({ code: 0, data: { ...mockCustomers.find(c => c.id === id), ...data, updatedAt: new Date().toISOString().split('T')[0] } }),
    delete: (id: string) => Promise.resolve({ code: 0, data: null }),
  },
  leads: {
    list: () => Promise.resolve({ code: 0, data: mockLeads }),
    create: (data: Omit<Lead, 'id' | 'createdAt' | 'updatedAt'>) => Promise.resolve({ code: 0, data: { ...data, id: '4', createdAt: new Date().toISOString().split('T')[0], updatedAt: new Date().toISOString().split('T')[0] } }),
    update: (id: string, data: Partial<Lead>) => Promise.resolve({ code: 0, data: { ...mockLeads.find(l => l.id === id), ...data, updatedAt: new Date().toISOString().split('T')[0] } }),
    delete: (id: string) => Promise.resolve({ code: 0, data: null }),
  },
  contracts: {
    list: () => Promise.resolve({ code: 0, data: mockContracts }),
    create: (data: Omit<Contract, 'id' | 'createdAt' | 'updatedAt'>) => Promise.resolve({ code: 0, data: { ...data, id: '3', createdAt: new Date().toISOString().split('T')[0], updatedAt: new Date().toISOString().split('T')[0] } }),
    update: (id: string, data: Partial<Contract>) => Promise.resolve({ code: 0, data: { ...mockContracts.find(c => c.id === id), ...data, updatedAt: new Date().toISOString().split('T')[0] } }),
  },
  accounting: {
    list: () => Promise.resolve({ code: 0, data: mockAccountings }),
    create: (data: Omit<Accounting, 'id' | 'createdAt'>) => Promise.resolve({ code: 0, data: { ...data, id: '6', createdAt: new Date().toISOString().split('T')[0] } }),
    delete: (id: string) => Promise.resolve({ code: 0, data: null }),
  },
  employees: {
    list: () => Promise.resolve({ code: 0, data: mockEmployees }),
  },
  salaries: {
    list: () => Promise.resolve({ code: 0, data: mockSalaries }),
    calculate: (month: string) => Promise.resolve({ code: 0, data: mockSalaries }),
  },
  suppliers: {
    list: () => Promise.resolve({ code: 0, data: mockSuppliers }),
    create: (data: Omit<Supplier, 'id' | 'createdAt' | 'updatedAt'>) => Promise.resolve({ code: 0, data: { ...data, id: '3', createdAt: new Date().toISOString().split('T')[0], updatedAt: new Date().toISOString().split('T')[0] } }),
  },
  supplierBills: {
    list: () => Promise.resolve({ code: 0, data: mockSupplierBills }),
    create: (data: Omit<SupplierBill, 'id' | 'createdAt' | 'updatedAt'>) => Promise.resolve({ code: 0, data: { ...data, id: '3', createdAt: new Date().toISOString().split('T')[0], updatedAt: new Date().toISOString().split('T')[0] } }),
    pay: (id: string, amount: number) => Promise.resolve({ code: 0, data: null }),
  },
  customerPays: {
    list: () => Promise.resolve({ code: 0, data: mockCustomerPays }),
    create: (data: Omit<CustomerPay, 'id' | 'createdAt' | 'updatedAt'>) => Promise.resolve({ code: 0, data: { ...data, id: '3', createdAt: new Date().toISOString().split('T')[0], updatedAt: new Date().toISOString().split('T')[0] } }),
    receive: (id: string, amount: number) => Promise.resolve({ code: 0, data: null }),
  },
  dashboard: {
    stats: () => Promise.resolve({ code: 0, data: mockStats }),
  },
}
