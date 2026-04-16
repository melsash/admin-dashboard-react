import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts'

const products = [
  { category: 'Electronics' }, { category: 'Electronics' }, { category: 'Electronics' },
  { category: 'Electronics' }, { category: 'Electronics' }, { category: 'Electronics' },
  { category: 'Furniture' },   { category: 'Furniture' },   { category: 'Furniture' },
  { category: 'Furniture' },   { category: 'Furniture' },
  { category: 'Stationery' },  { category: 'Stationery' },  { category: 'Stationery' },
  { category: 'Stationery' },
]

const employees = [
  { department: 'Engineering' }, { department: 'Engineering' }, { department: 'Engineering' },
  { department: 'Engineering' }, { department: 'Engineering' },
  { department: 'Design' },      { department: 'Design' },
  { department: 'Management' },  { department: 'Management' },
  { department: 'Analytics' },
  { department: 'Sales' },       { department: 'Sales' },
  { department: 'Marketing' },
]

const COLORS = ['#4f8ef7', '#7c5cfc', '#3ecf8e', '#f59e0b', '#ef4444', '#06b6d4']

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#1c2030', border: '1px solid #252a3a', borderRadius: 8, padding: '10px 14px' }}>
        <p style={{ fontSize: 12, color: '#8892aa', marginBottom: 4 }}>{label}</p>
        <p style={{ fontSize: 14, fontWeight: 700, color: '#e8ecf4' }}>{payload[0].value}</p>
      </div>
    )
  }
  return null
}

export default function Dashboard() {
  // Chart 1: Products by Category
  const productData = Object.entries(
    products.reduce((acc, p) => ({ ...acc, [p.category]: (acc[p.category] || 0) + 1 }), {})
  ).map(([name, value]) => ({ name, value }))

  // Chart 2: Employees by Department
  const employeeData = Object.entries(
    employees.reduce((acc, e) => ({ ...acc, [e.department]: (acc[e.department] || 0) + 1 }), {})
  ).map(([name, value]) => ({ name, value }))

  const stats = [
    { label: 'Total Products', value: products.length,  color: 'var(--accent)',  icon: '' },
    { label: 'Employees',      value: employees.length, color: 'var(--accent2)', icon: '' },
    { label: 'Categories',     value: productData.length, color: 'var(--green)', icon: '' },
    { label: 'Departments',    value: employeeData.length, color: '#f59e0b',     icon: '' },
  ]

  return (
    <div style={{ color: 'var(--text)' }}>
      <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 20 }}>Dashboard Overview</h2>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 24 }}>
        {stats.map(s => (
          <div key={s.label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '18px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontSize: 11, color: 'var(--text2)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>{s.label}</span>
              <span style={{ fontSize: 18 }}>{s.icon}</span>
            </div>
            <div style={{ fontSize: 32, fontWeight: 800, fontFamily: 'JetBrains Mono', color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>

        {/* Chart 1: Bar — Products by Category */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 700 }}> Products by Category</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 2 }}>Distribution across categories</div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={productData} barSize={40}>
              <XAxis dataKey="name" tick={{ fill: '#8892aa', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#8892aa', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
              <Bar dataKey="value" radius={[6,6,0,0]}>
                {productData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Chart 2: Pie — Employees by Department */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 700 }}>👥 Employees by Department</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 2 }}>Headcount per department</div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={employeeData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                {employeeData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                formatter={(value) => <span style={{ fontSize: 12, color: '#8892aa' }}>{value}</span>}
                iconType="circle" iconSize={8}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}