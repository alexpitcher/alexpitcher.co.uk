import React from 'react';
const RB = ['#ff7a4d', '#8fc1ff', '#f4efe2', '#4d8dff', '#c2ccdf'];
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Drawn hardware, not an interface: two devices appearing in one controller. */
export function SidecarDrawing() {
    return <svg viewBox="0 0 690 390" role="img" aria-label="Drawing: an Aruba CX switch and a Juniper Mist access point feeding one UniFi Network controller" style={{ width: '100%', height: 'auto', display: 'block' }} fontWeight="600" fontSize="17">
        {RB.map((c, i) => { const o = i * 9; return <g key={c} fill="none" stroke={c} strokeWidth="9.3"><path d={`M${170 + o} 296 V${214 - o} Q${170 + o} ${196 - o} ${188 + o} ${196 - o} H300`}/><path d={`M${560 - o} 284 V${214 - o} Q${560 - o} ${196 - o} ${542 - o} ${196 - o} H300`}/></g>; })}
        <rect x="196" y="24" width="338" height="196" rx="16" fill="#fff"/><text x="365" y="62" textAnchor="middle" fill="#0b1733" fontSize="22" fontWeight="700" style={{ fontFamily: 'var(--disp)' }}>UniFi Network</text>
        <rect x="222" y="112" width="136" height="24" rx="5" fill="#d9e0ee"/>{range(6).map(i => <rect key={i} x={230 + i * 12} y="119" width="8" height="10" fill="#0b1733"/>)}<text x="290" y="166" textAnchor="middle" fill="#0b1733">a switch</text>
        <circle cx="446" cy="120" r="25" fill="#d9e0ee"/><circle cx="446" cy="120" r="12" fill="none" stroke="#1668e3" strokeWidth="3"/><text x="446" y="166" textAnchor="middle" fill="#0b1733">an access point</text>
        <rect x="24" y="284" width="352" height="66" rx="8" fill="#e8edf7"/>
        {range(2).flatMap(r => range(12).map(c => { const x = 52 + c * 25 + (c > 5 ? 10 : 0), y = 300 + r * 24; return <g key={r + '-' + c}><rect x={x} y={y} width="19" height="17" rx="2.5" fill="#0b1733"/><rect x={x + 4} y={y + (r ? 10 : 3)} width="11" height="4" rx="1" fill={(c + r) % 4 ? RB[(c * 2 + r * 3) % 5] : '#5d6a8d'}/></g>; }))}
        <text x="24" y="378" fill="#fff">Aruba CX switch</text>
        <rect x="484" y="276" width="116" height="82" rx="20" fill="#fff"/><rect x="484" y="334" width="116" height="24" rx="12" fill="#d9e0ee"/><circle cx="542" cy="318" r="4.5" fill="#ff7a4d"/><text x="456" y="382" fill="#fff">Juniper Mist access point</text>
    </svg>;
}
