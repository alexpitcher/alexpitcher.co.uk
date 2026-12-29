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

/** The five shelves of the infrastructure rack. */
export function RackArt({ i }: { i: number }) {
    const box = '#c7d0e4', dark = '#24304f', navy = '#0b1733';
    const art = [
        <>{range(2).flatMap(r => range(12).map(c => <g key={r + '-' + c}><rect x={22 + c * 27} y={27 + r * 28} width="21" height="20" rx="3" fill={navy}/><rect x={27 + c * 27} y={r ? 60 : 31} width="11" height="5" fill={RB[(c + r * 2) % 5]}/></g>))}<path d="M60 37C70 96 180 96 195 65" stroke="#f4efe2" strokeWidth="6" fill="none"/><path d="M141 37C150 104 270 100 276 65" stroke="#ff7a4d" strokeWidth="6" fill="none"/></>,
        <>{range(2).map(k => { const y = 14 + k * 40; return <g key={k}><rect x="16" y={y} width="328" height="34" rx="4" fill={box}/>{range(8).map(c => <g key={c}><rect x={28 + c * 27} y={y + 6} width="22" height="22" rx="2" fill={dark}/><rect x={32 + c * 27} y={y + 22} width="14" height="3" fill="#8fc1ff"/></g>)}<circle cx="322" cy={y + 17} r="6" fill="#1668e3"/><path d={`M254 ${y + 10}h46M254 ${y + 17}h46M254 ${y + 24}h46`} stroke={dark} strokeWidth="3"/></g>; })}</>,
        <><rect x="16" y="12" width="328" height="80" rx="4" fill={box}/>{range(3).flatMap(r => range(4).map(c => <g key={r + '-' + c}><rect x={24 + c * 79} y={18 + r * 24} width="74" height="20" rx="2" fill={dark}/><rect x={30 + c * 79} y={26 + r * 24} width="26" height="4" fill="#8594b8"/><circle cx={90 + c * 79} cy={28 + r * 24} r="3.5" fill={r === 1 && c === 2 ? '#ff7a4d' : '#8fc1ff'}/></g>))}</>,
        <>{RB.map((c, k) => <path key={c} d={`M0 ${20 + k * 16}H${120 + k * 8}c30 0 26 ${(2 - k) * 16} 56 ${(2 - k) * 16}H360`} fill="none" stroke={c} strokeWidth="9"/>)}<rect x="206" y="28" width="60" height="48" rx="8" fill="#fff"/><path d="m222 52 10 10 18-20" stroke="#1257c4" strokeWidth="7" fill="none"/></>,
        <><rect x="16" y="14" width="140" height="76" rx="6" fill={box}/><rect x="24" y="22" width="124" height="60" rx="3" fill={navy}/><path d="M30 60h22l8-22 12 34 10-20 8 8h50" stroke="#8fc1ff" strokeWidth="4" fill="none"/>{range(5).map(c => <g key={c}><rect x={180 + c * 33} y="26" width="22" height="52" rx="4" fill={navy}/><rect x={177 + c * 33} y={30 + (c * 17) % 36} width="28" height="12" rx="3" fill={RB[c]}/></g>)}</>
    ][i];
    return <svg className="art" viewBox="0 0 360 104" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{art}</svg>;
}
