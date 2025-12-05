import React from 'react'


export default function Shape({ data }){
return (
<div style={{ padding: 12, minWidth: 120, minHeight: 60, background: 'rgba(255,255,255,0.9)', border: '1px solid #ddd', borderRadius: 6 }}>
<div style={{ fontWeight: 700 }}>{data?.label || 'Box'}</div>
<div style={{ fontSize: 12, opacity: 0.7 }}>A simple rectangle node</div>
</div>
)
}