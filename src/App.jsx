import { useState } from 'react'

function App() {
  const [sender, setSender] = useState('')
  const [receiver, setReceiver] = useState('')
  const [amount, setAmount] = useState('')
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)
  const [transactions, setTransactions] = useState([])

  const handleSend = () => {
    if (!sender || !receiver || !amount) {
      setStatus('❌ Please fill in all fields.')
      return
    }
    if (isNaN(amount) || Number(amount) <= 0) {
      setStatus('❌ Please enter a valid amount.')
      return
    }
    setLoading(true)
    setStatus('')
    setTimeout(() => {
      const tx = {
        id: Date.now(),
        from: sender,
        to: receiver,
        amount: Number(amount).toFixed(2),
        time: new Date().toLocaleTimeString(),
      }
      setTransactions(prev => [tx, ...prev])
      setStatus('✅ Payment sent successfully!')
      setAmount('')
      setLoading(false)
    }, 1500)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5', fontFamily: 'sans-serif', padding: '40px 20px' }}>
      <div style={{ maxWidth: '480px', margin: '0 auto' }}>

        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: '700', margin: '0 0 8px' }}>⚡ Arc P2P Payments</h1>
          <p style={{ color: '#666', margin: 0 }}>Send USDC instantly on Arc testnet</p>
        </div>

        <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', marginBottom: '24px' }}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '13px', color: '#666', marginBottom: '6px' }}>Your Wallet Address</label>
            <input
              type="text"
              placeholder="0x1234...abcd"
              value={sender}
              onChange={e => setSender(e.target.value)}
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #e0e0e0', fontSize: '14px', boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '13px', color: '#666', marginBottom: '6px' }}>Recipient Wallet Address</label>
            <input
              type="text"
              placeholder="0x5678...efgh"
              value={receiver}
              onChange={e => setReceiver(e.target.value)}
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #e0e0e0', fontSize: '14px', boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '13px', color: '#666', marginBottom: '6px' }}>Amount (USDC)</label>
            <input
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #e0e0e0', fontSize: '14px', boxSizing: 'border-box' }}
            />
          </div>

          <button
            onClick={handleSend}
            disabled={loading}
            style={{ width: '100%', padding: '14px', borderRadius: '8px', border: 'none', background: loading ? '#ccc' : '#6C47FF', color: '#fff', fontSize: '16px', fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer' }}
          >
            {loading ? 'Sending...' : 'Send USDC →'}
          </button>

          {status && (
            <p style={{ textAlign: 'center', marginTop: '12px', fontSize: '14px', color: status.startsWith('✅') ? 'green' : 'red' }}>
              {status}
            </p>
          )}
        </div>

        {transactions.length > 0 && (
          <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}>
            <h2 style={{ fontSize: '16px', fontWeight: '600', margin: '0 0 16px' }}>Transaction History</h2>
            {transactions.map(tx => (
              <div key={tx.id} style={{ padding: '12px 0', borderBottom: '1px solid #f0f0f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontSize: '14px', fontWeight: '600', color: '#6C47FF' }}>+{tx.amount} USDC</span>
                  <span style={{ fontSize: '12px', color: '#999' }}>{tx.time}</span>
                </div>
                <div style={{ fontSize: '12px', color: '#666' }}>From: {tx.from}</div>
                <div style={{ fontSize: '12px', color: '#666' }}>To: {tx.to}</div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  )
}

export default App