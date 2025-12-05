import React from 'react'


export default function BottomButton({ onAddShape }){
return (
<div className="bottom-toolbar">
<div style={{ fontWeight: 600 }}>Toolbar</div>
<button onClick={onAddShape}>Add Box</button>
</div>
)
}