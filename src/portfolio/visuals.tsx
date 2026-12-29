import React from 'react';

const node = (text: string, className = '') => <span className={'diagram-node ' + className}>{text}</span>;
export function Graphic({ kind }: { kind: string }) {
    return <div className={'project-graphic graphic-' + kind} aria-hidden="true">
        {kind === 'network' && <div className="diagram">
            {node('UniFi Network', 'primary')}<div className="connector"/><div className="branch-line"/>
            <div className="diagram-row">{node('Aruba CX')}{node('Juniper Mist')}</div>
            <div className="port-row">{Array.from({length: 12}, (_, i) => <i key={i}/>)}</div>
        </div>}
        {kind === 'takeback' && <div className="takeback-diagram"><div className="orbit"/>{node('AI', 'side left')}{node('Human control', 'center')}{node('Tools', 'side right')}<span className="diagram-caption">Inspect · Verify · Recover</span></div>}
        {kind === 'forum' && <div className="mini-window"><div className="mini-title">PeerForum <span>● ● ●</span></div><div className="mini-body"><div className="mini-sidebar"><i/><i/><i/></div><div className="mini-conversation">{[0,1,2].map(n=><div className="mini-message" key={n}><b>{n===1?'A':'P'}</b><span><i/><i/></span></div>)}</div></div></div>}
        {kind === 'compute' && <div className="compute-diagram"><div className="compute-links"/>{['Peer A','Peer B','Peer C'].map((x,i)=><div className={'compute-peer peer-'+i} key={x}><div className="server-unit"/><div className="server-unit"/><small>{x}</small></div>)}</div>}
        {kind === 'terminal' && <div className="terminal-window"><span>LanAudit / diagnostics</span><p>interface &nbsp;&nbsp; <em>en0</em></p><p>gateway &nbsp;&nbsp;&nbsp; <em>reachable</em></p><p>DNS &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <em>resolved</em></p><p>VLAN &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <em>test available</em></p><small>Illustrative output</small></div>}
        {kind === 'policy' && <div className="diagram">{node('AI client')}<div className="connector"/>{node('Policy gateway','primary')}<div className="connector"/><div className="diagram-row">{node('Read')}{node('Verified write')}</div></div>}
        {kind === 'switch' && <div className="switch-diagram"><div className="mini-title">AOS-CX / interfaces</div><div className="port-row">{Array.from({length: 24}, (_, i)=><i key={i} className={i%4===0?'inactive':''}/>)}</div><div className="switch-labels"><span>Ports</span><span>VLANs</span><span>PoE</span></div></div>}
        {kind === 'pod' && <div className="pod-diagram"><div className="pod-device"><div/><i/></div><div className="connector-h"/><div className="head-unit"><span>PodBahn</span><div className="album-sample"/><div className="controls">◀ &nbsp; ▶ &nbsp; ▶▶</div></div></div>}
        {kind === 'rail' && <div className="rail-diagram"><div className="rail-track a"/><div className="rail-track b"/><div className="rail-track c"/><div className="rail-station one"/><div className="rail-station two"/><div className="rail-station three"/><div className="rail-label">Operations · Stations · Borders</div></div>}
        {kind === 'server' && <div className="rack">{[1,2,3,4].map(n=><div className="server-unit" key={n}/>)}</div>}
    </div>;
}
