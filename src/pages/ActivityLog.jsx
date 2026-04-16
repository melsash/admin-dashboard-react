import { useActivity } from '../context/ActivityContext'

const typeStyle = (type) => ({
  display: 'inline-block', padding: '3px 10px', borderRadius: 6, fontSize: 11, fontWeight: 700,
  background: type === 'success' ? 'rgba(62,207,142,0.12)' : type === 'error' ? 'rgba(239,68,68,0.1)' : 'rgba(79,142,247,0.12)',
  color: type === 'success' ? '#3ecf8e' : type === 'error' ? '#f87171' : '#4f8ef7',
})

export default function ActivityLog() {
  const { logs } = useActivity()

  return (
    <div style={{ color: 'var(--text)' }}>
      <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 20 }}>
        Activity Log <span style={{ fontSize: 14, color: 'var(--text2)', fontWeight: 400 }}>({logs.length})</span>
      </h2>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              {['Time', 'Action', 'Type'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '10px 16px', fontSize: 11, fontWeight: 700, letterSpacing: 1, color: 'var(--text2)', textTransform: 'uppercase', borderBottom: '1px solid var(--border)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {logs.map((log, i) => (
              <tr key={log.id} style={{ background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)' }}>
                <td style={{ padding: '11px 16px', fontSize: 12, color: 'var(--text2)', fontFamily: 'JetBrains Mono', borderBottom: '1px solid var(--border)', whiteSpace: 'nowrap' }}>
                  {new Date(log.time).toLocaleTimeString()} · {new Date(log.time).toLocaleDateString()}
                </td>
                <td style={{ padding: '11px 16px', fontSize: 13, borderBottom: '1px solid var(--border)' }}>{log.action}</td>
                <td style={{ padding: '11px 16px', borderBottom: '1px solid var(--border)' }}><span style={typeStyle(log.type)}>{log.type}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}