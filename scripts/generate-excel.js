const ExcelJS = require('exceljs')
const path = require('path')

async function generateExcel() {
  const workbook = new ExcelJS.Workbook()
  
  const structureSheet = workbook.addWorksheet('项目结构')
  const modulesSheet = workbook.addWorksheet('功能模块')
  const fieldsSheet = workbook.addWorksheet('数据字段')
  const businessSheet = workbook.addWorksheet('业务规则')

  const headerStyle = {
    font: { bold: true, size: 12, color: { argb: 'FFFFFFFF' } },
    fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1890FF' } },
    alignment: { vertical: 'middle', horizontal: 'center' },
    border: { top: { style: 'thin' }, left: { style: 'thin' }, bottom: { style: 'thin' }, right: { style: 'thin' } }
  }

  const cellStyle = {
    alignment: { vertical: 'middle', horizontal: 'left', wrapText: true },
    border: { top: { style: 'thin' }, left: { style: 'thin' }, bottom: { style: 'thin' }, right: { style: 'thin' } }
  }

  const categoryStyle = {
    font: { bold: true, color: { argb: 'FF1890FF' } },
    fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE6F7FF' } },
    alignment: { vertical: 'middle', horizontal: 'left' },
    border: { top: { style: 'thin' }, left: { style: 'thin' }, bottom: { style: 'thin' }, right: { style: 'thin' } }
  }

  structureSheet.columns = [
    { header: '模块', key: 'module', width: 20 },
    { header: '文件路径', key: 'path', width: 40 },
    { header: '功能描述', key: 'description', width: 50 },
    { header: '状态', key: 'status', width: 12 },
    { header: '优先级', key: 'priority', width: 12 },
    { header: '备注', key: 'note', width: 30 }
  ]

  const structureData = [
    { module: '首页', path: 'src/pages/index/index.vue', description: '仪表盘首页，显示关键数据统计、快捷操作、待办事项、最近客户', status: '已完成', priority: '高', note: '' },
    { module: '', path: '', description: '', status: '', priority: '', note: '' },
    { module: 'CRM模块', path: '', description: '', status: '', priority: '', note: '' },
    { module: '客户管理', path: 'src/pages/crm/customer/list.vue', description: '客户列表页，支持搜索、筛选、查看客户详情', status: '已完成', priority: '高', note: '' },
    { module: '', path: 'src/pages/crm/customer/detail.vue', description: '客户详情页，显示客户信息、跟进记录', status: '已完成', priority: '高', note: '' },
    { module: '', path: 'src/pages/crm/customer/add.vue', description: '新增/编辑客户页', status: '已完成', priority: '高', note: '' },
    { module: '线索管理', path: 'src/pages/crm/lead/list.vue', description: '线索列表页，支持线索分配、转化、跟进', status: '已完成', priority: '高', note: '' },
    { module: '合同管理', path: 'src/pages/crm/contract/list.vue', description: '合同列表页，支持合同创建、审批、执行跟踪', status: '已完成', priority: '中', note: '' },
    { module: '', path: '', description: '', status: '', priority: '', note: '' },
    { module: '财务模块', path: '', description: '', status: '', priority: '', note: '' },
    { module: '记账管理', path: 'src/pages/finance/accounting/list.vue', description: '记账列表页，显示收支明细、统计汇总', status: '已完成', priority: '高', note: '' },
    { module: '', path: 'src/pages/finance/accounting/add.vue', description: '新增记账页，支持收入/支出录入', status: '已完成', priority: '高', note: '' },
    { module: '利润统计', path: 'src/pages/finance/profit/index.vue', description: '利润统计页，显示收入、支出、利润趋势', status: '已完成', priority: '高', note: '' },
    { module: '工资管理', path: 'src/pages/finance/salary/list.vue', description: '工资管理页，支持工资计算、提成管理', status: '已完成', priority: '高', note: '' },
    { module: '供应商结算', path: 'src/pages/finance/supplier/list.vue', description: '供应商结算页，管理应付账款、结算记录', status: '已完成', priority: '高', note: '' },
    { module: '客户收款', path: 'src/pages/finance/customer-pay/list.vue', description: '客户收款页，管理应收账款、收款记录', status: '已完成', priority: '高', note: '' },
    { module: '', path: '', description: '', status: '', priority: '', note: '' },
    { module: '报表模块', path: '', description: '', status: '', priority: '', note: '' },
    { module: '数据报表', path: 'src/pages/statistics/index.vue', description: '综合报表页，收入趋势、客户来源、收支对比', status: '已完成', priority: '中', note: '' },
    { module: '个人中心', path: 'src/pages/profile/index.vue', description: '个人中心页，菜单导航、系统设置', status: '已完成', priority: '低', note: '' },
  ]

  structureSheet.addRows(structureData)

  structureSheet.eachRow((row, rowNumber) => {
    row.eachCell((cell) => {
      if (rowNumber === 1) {
        cell.style = headerStyle
      } else if (row.getCell(1).value && row.getCell(1).value !== '') {
        cell.style = categoryStyle
      } else {
        cell.style = cellStyle
      }
    })
  })

  modulesSheet.columns = [
    { header: '模块', key: 'module', width: 20 },
    { header: '功能点', key: 'feature', width: 30 },
    { header: '功能描述', key: 'description', width: 50 },
    { header: '是否需要', key: 'needed', width: 12 },
    { header: '优先级', key: 'priority', width: 12 },
    { header: '备注', key: 'note', width: 30 }
  ]

  const modulesData = [
    { module: 'CRM模块', feature: '', description: '', needed: '', priority: '', note: '' },
    { module: '', feature: '客户列表', description: '查看所有客户，支持按状态、来源筛选，支持搜索', needed: '是', priority: '高', note: '' },
    { module: '', feature: '客户详情', description: '查看客户详细信息、跟进记录、合同信息', needed: '是', priority: '高', note: '' },
    { module: '', feature: '新增客户', description: '添加新客户，填写基本信息、业务信息', needed: '是', priority: '高', note: '' },
    { module: '', feature: '编辑客户', description: '修改客户信息', needed: '是', priority: '高', note: '' },
    { module: '', feature: '客户跟进', description: '记录客户跟进情况，设置下次跟进时间', needed: '是', priority: '高', note: '' },
    { module: '', feature: '线索管理', description: '管理销售线索，支持分配、转化、跟进', needed: '是', priority: '高', note: '' },
    { module: '', feature: '合同管理', description: '创建合同、审批流程、执行跟踪', needed: '是', priority: '中', note: '' },
    { module: '', feature: '', description: '', needed: '', priority: '', note: '' },
    { module: '财务模块', feature: '', description: '', needed: '', priority: '', note: '' },
    { module: '', feature: '记账管理', description: '记录收入和支出，支持分类、备注、凭证上传', needed: '是', priority: '高', note: '' },
    { module: '', feature: '利润统计', description: '自动计算利润，显示收入、支出、利润趋势', needed: '是', priority: '高', note: '' },
    { module: '', feature: '工资管理', description: '员工工资计算，包含基本工资、提成、奖金', needed: '是', priority: '高', note: '' },
    { module: '', feature: '供应商结算', description: '管理供应商应付账款，记录结算情况', needed: '是', priority: '高', note: '' },
    { module: '', feature: '客户收款', description: '管理客户应收账款，记录收款进度', needed: '是', priority: '高', note: '' },
    { module: '', feature: '凭证上传', description: '上传发票、收据等凭证照片', needed: '是', priority: '中', note: '' },
    { module: '', feature: '报表导出', description: '导出财务报表（Excel格式）', needed: '是', priority: '中', note: '' },
    { module: '', feature: '', description: '', needed: '', priority: '', note: '' },
    { module: '报表模块', feature: '', description: '', needed: '', priority: '', note: '' },
    { module: '', feature: '收入趋势', description: '显示近6个月的收入趋势图', needed: '是', priority: '中', note: '' },
    { module: '', feature: '客户来源分布', description: '饼图展示客户来源占比', needed: '是', priority: '中', note: '' },
    { module: '', feature: '收支对比', description: '柱状图对比每月收入和支出', needed: '是', priority: '中', note: '' },
    { module: '', feature: '数据统计', description: '客户总数、新增客户、本月收入、本月利润', needed: '是', priority: '中', note: '' },
    { module: '', feature: '', description: '', needed: '', priority: '', note: '' },
    { module: '其他功能', feature: '', description: '', needed: '', priority: '', note: '' },
    { module: '', feature: '钉钉集成', description: '对接钉钉通讯录、消息推送、审批流程', needed: '是', priority: '高', note: '' },
    { module: '', feature: '权限管理', description: '不同角色查看不同数据', needed: '是', priority: '中', note: '' },
    { module: '', feature: '数据导出', description: '导出客户、财务等数据', needed: '是', priority: '低', note: '' },
  ]

  modulesSheet.addRows(modulesData)

  modulesSheet.eachRow((row, rowNumber) => {
    row.eachCell((cell) => {
      if (rowNumber === 1) {
        cell.style = headerStyle
      } else if (row.getCell(1).value && row.getCell(1).value !== '') {
        cell.style = categoryStyle
      } else {
        cell.style = cellStyle
      }
    })
  })

  fieldsSheet.columns = [
    { header: '数据表', key: 'table', width: 20 },
    { header: '字段名', key: 'field', width: 25 },
    { header: '字段说明', key: 'description', width: 30 },
    { header: '数据类型', key: 'type', width: 15 },
    { header: '是否必填', key: 'required', width: 12 },
    { header: '是否需要', key: 'needed', width: 12 },
    { header: '备注', key: 'note', width: 30 }
  ]

  const fieldsData = [
    { table: '客户表', field: '', description: '', type: '', required: '', needed: '', note: '' },
    { table: '', field: 'id', description: '客户ID', type: 'string', required: '是', needed: '是', note: '自动生成' },
    { table: '', field: 'name', description: '客户名称', type: 'string', required: '是', needed: '是', note: '' },
    { table: '', field: 'phone', description: '联系电话', type: 'string', required: '是', needed: '是', note: '' },
    { table: '', field: 'email', description: '电子邮箱', type: 'string', required: '否', needed: '是', note: '' },
    { table: '', field: 'company', description: '公司名称', type: 'string', required: '否', needed: '是', note: '' },
    { table: '', field: 'source', description: '客户来源', type: 'string', required: '是', needed: '是', note: '官网/转介绍/展会/地推/线上广告等' },
    { table: '', field: 'status', description: '客户状态', type: 'string', required: '是', needed: '是', note: '潜在/已联系/洽谈中/已签约/流失' },
    { table: '', field: 'followUpDate', description: '下次跟进日期', type: 'string', required: '否', needed: '是', note: '' },
    { table: '', field: 'remark', description: '备注', type: 'string', required: '否', needed: '是', note: '' },
    { table: '', field: 'createdAt', description: '创建时间', type: 'string', required: '是', needed: '是', note: '自动生成' },
    { table: '', field: 'updatedAt', description: '更新时间', type: 'string', required: '是', needed: '是', note: '自动生成' },
    { table: '', field: '', description: '', type: '', required: '', needed: '', note: '' },
    { table: '记账表', field: '', description: '', type: '', required: '', needed: '', note: '' },
    { table: '', field: 'id', description: '记账ID', type: 'string', required: '是', needed: '是', note: '自动生成' },
    { table: '', field: 'type', description: '类型', type: 'string', required: '是', needed: '是', note: '收入/支出' },
    { table: '', field: 'category', description: '分类', type: 'string', required: '是', needed: '是', note: '见业务规则表' },
    { table: '', field: 'amount', description: '金额', type: 'number', required: '是', needed: '是', note: '' },
    { table: '', field: 'description', description: '描述', type: 'string', required: '否', needed: '是', note: '' },
    { table: '', field: 'receiptUrl', description: '凭证图片URL', type: 'string', required: '否', needed: '是', note: '' },
    { table: '', field: 'date', description: '记账日期', type: 'string', required: '是', needed: '是', note: '' },
    { table: '', field: 'createdAt', description: '创建时间', type: 'string', required: '是', needed: '是', note: '自动生成' },
    { table: '', field: '', description: '', type: '', required: '', needed: '', note: '' },
    { table: '员工表', field: '', description: '', type: '', required: '', needed: '', note: '' },
    { table: '', field: 'id', description: '员工ID', type: 'string', required: '是', needed: '是', note: '自动生成' },
    { table: '', field: 'name', description: '员工姓名', type: 'string', required: '是', needed: '是', note: '' },
    { table: '', field: 'phone', description: '联系电话', type: 'string', required: '是', needed: '是', note: '' },
    { table: '', field: 'position', description: '职位', type: 'string', required: '是', needed: '是', note: '' },
    { table: '', field: 'department', description: '部门', type: 'string', required: '是', needed: '是', note: '' },
    { table: '', field: 'baseSalary', description: '基本工资', type: 'number', required: '是', needed: '是', note: '' },
    { table: '', field: 'commissionRate', description: '提成比例', type: 'number', required: '是', needed: '是', note: '如0.05表示5%' },
    { table: '', field: '', description: '', type: '', required: '', needed: '', note: '' },
    { table: '工资表', field: '', description: '', type: '', required: '', needed: '', note: '' },
    { table: '', field: 'id', description: '工资ID', type: 'string', required: '是', needed: '是', note: '自动生成' },
    { table: '', field: 'employeeId', description: '员工ID', type: 'string', required: '是', needed: '是', note: '' },
    { table: '', field: 'employeeName', description: '员工姓名', type: 'string', required: '是', needed: '是', note: '' },
    { table: '', field: 'month', description: '月份', type: 'string', required: '是', needed: '是', note: '格式：2026-04' },
    { table: '', field: 'baseSalary', description: '基本工资', type: 'number', required: '是', needed: '是', note: '' },
    { table: '', field: 'commission', description: '提成', type: 'number', required: '是', needed: '是', note: '' },
    { table: '', field: 'bonus', description: '奖金', type: 'number', required: '否', needed: '是', note: '' },
    { table: '', field: 'deduction', description: '扣款', type: 'number', required: '否', needed: '是', note: '' },
    { table: '', field: 'total', description: '实发工资', type: 'number', required: '是', needed: '是', note: '自动计算' },
    { table: '', field: 'status', description: '状态', type: 'string', required: '是', needed: '是', note: '已计算/已发放/待发放' },
  ]

  fieldsSheet.addRows(fieldsData)

  fieldsSheet.eachRow((row, rowNumber) => {
    row.eachCell((cell) => {
      if (rowNumber === 1) {
        cell.style = headerStyle
      } else if (row.getCell(1).value && row.getCell(1).value !== '') {
        cell.style = categoryStyle
      } else {
        cell.style = cellStyle
      }
    })
  })

  businessSheet.columns = [
    { header: '规则类型', key: 'type', width: 20 },
    { header: '规则项', key: 'item', width: 30 },
    { header: '规则说明', key: 'description', width: 50 },
    { header: '当前值', key: 'current', width: 30 },
    { header: '修改值', key: 'modified', width: 30 },
    { header: '备注', key: 'note', width: 30 }
  ]

  const businessData = [
    { type: '记账分类', item: '', description: '', current: '', modified: '', note: '' },
    { type: '', item: '收入分类', description: '记账时选择的收入分类选项', current: '销售收入、服务收入、咨询费、佣金收入、其他收入', modified: '', note: '请修改为实际需要的分类' },
    { type: '', item: '支出分类', description: '记账时选择的支出分类选项', current: '办公费、差旅费、房租、水电费、工资、社保、原材料采购、广告费、其他支出', modified: '', note: '请修改为实际需要的分类' },
    { type: '', item: '', description: '', current: '', modified: '', note: '' },
    { type: '客户来源', item: '', description: '', current: '', modified: '', note: '' },
    { type: '', item: '来源选项', description: '新增客户时选择的客户来源', current: '官网、转介绍、展会、地推、线上广告、电话营销、其他', modified: '', note: '请修改为实际需要的来源' },
    { type: '', item: '', description: '', current: '', modified: '', note: '' },
    { type: '提成规则', item: '', description: '', current: '', modified: '', note: '' },
    { type: '', item: '提成计算方式', description: '员工提成的计算方式', current: '按销售额比例计算', modified: '', note: '可选：按销售额比例/按利润比例/固定金额' },
    { type: '', item: '提成比例', description: '每个员工的提成比例', current: '销售A: 5%, 销售B: 3%', modified: '', note: '请填写实际员工的提成比例' },
    { type: '', item: '提成计算周期', description: '提成的计算周期', current: '按月计算', modified: '', note: '可选：按月/按季/按年' },
    { type: '', item: '阶梯提成规则', description: '销售额达到不同档次时，提成比例不同', current: '无', modified: '', note: '如需要请填写，例如：月销售额超10万额外+1%' },
    { type: '', item: '', description: '', current: '', modified: '', note: '' },
    { type: '结算规则', item: '', description: '', current: '', modified: '', note: '' },
    { type: '', item: '供应商结算周期', description: '与供应商的结算周期', current: '月结', modified: '', note: '可选：月结/季结/周结/即时结算' },
    { type: '', item: '客户收款方式', description: '客户付款的方式', current: '预付、货到付款、月结', modified: '', note: '请修改为实际需要的收款方式' },
    { type: '', item: '结算提醒天数', description: '到期前多少天提醒', current: '7天', modified: '', note: '' },
    { type: '', item: '', description: '', current: '', modified: '', note: '' },
    { type: '其他规则', item: '', description: '', current: '', modified: '', note: '' },
    { type: '', item: '钉钉企业ID', description: '钉钉开放平台的企业ID', current: '', modified: '', note: '请填写' },
    { type: '', item: '钉钉应用AppKey', description: '钉钉应用的AppKey', current: '', modified: '', note: '请填写' },
    { type: '', item: '钉钉应用AppSecret', description: '钉钉应用的AppSecret', current: '', modified: '', note: '请填写' },
    { type: '', item: '服务器域名', description: '后端服务器的域名（如需要自建服务器）', current: '', modified: '', note: '可选，如使用UniCloud则不需要' },
  ]

  businessSheet.addRows(businessData)

  businessSheet.eachRow((row, rowNumber) => {
    row.eachCell((cell) => {
      if (rowNumber === 1) {
        cell.style = headerStyle
      } else if (row.getCell(1).value && row.getCell(1).value !== '') {
        cell.style = categoryStyle
      } else {
        cell.style = cellStyle
      }
    })
  })

  const filePath = path.join(__dirname, '../柚子旅游CRM需求文档.xlsx')
  await workbook.xlsx.writeFile(filePath)
  console.log(`Excel文件已生成: ${filePath}`)
}

generateExcel().catch(console.error)