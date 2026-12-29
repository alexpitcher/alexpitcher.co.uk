const gh = 'https://github.com/alexpitcher/';
export type Shot = { file: string; caption: string; source: string; portrait?: boolean };
export type DevProject = {
    slug: string; name: string; type: string; description: string; detail: string;
    repo?: string; website?: string; run?: {label:string; href:string}; status: string; shots?: Shot[];
};
const rail = gh + 'railwaylink/pull/216';
const border = gh + 'borderlink/pull/273';
const security = gh + 'borderlink/pull/270';
const pod = gh + 'PodBahn/pull/8';
export const devProjects: DevProject[] = [
    {slug:'railwaylink',name:'RailwayLink',type:'Minecraft mod',description:'Run a railway inside Minecraft. Control desks, live train maps and operator management.',detail:'An extension for Minecraft Transit Railway, built for multiplayer worlds. Companies can operate their own services, manage stations and depots, and hold or cancel departures from an in-world control desk. The screenshots are from automated real-client tests in a test world.',repo:gh+'railwaylink',status:'In development',run:{label:'Setup & source',href:gh+'railwaylink'},shots:[
        {file:'rail-desk',caption:'The three-screen control desk, seated in-game.',source:rail},
        {file:'rail-map',caption:'Live train selection on the control desk map.',source:rail},
        {file:'rail-network',caption:'The railway administration network overview.',source:rail},
        {file:'rail-train',caption:'Selected train and its operating controls.',source:rail}
    ]},
    {slug:'borderlink',name:'BorderLink',type:'Minecraft mod',description:'Border crossings, gates and passenger information for multiplayer transport worlds.',detail:'Companion software for our Minecraft transport world, with fictional passports, checkpoints and railway integration. The screenshots show the checkpoint equipment, alarm states and station information boards in real-client test worlds.',repo:gh+'borderlink',status:'In development',run:{label:'Setup & source',href:gh+'borderlink'},shots:[
        {file:'border-checkpoint',caption:'An in-game checkpoint with ceiling lights and gate equipment.',source:security},
        {file:'border-alarm',caption:'The same checkpoint in its alarm state.',source:security},
        {file:'border-screen',caption:'Device setup and binding controls.',source:security},
        {file:'border-boards',caption:'Station board styles rendered in the Minecraft client.',source:border},
        {file:'border-state',caption:'Held, released and cancelled services reflected on boards.',source:border},
        {file:'border-distance',caption:'Distance and placement settings for station boards.',source:border}
    ]},
    {slug:'podbahn',name:'PodBahn',type:'Android / hardware',description:'An Android car interface for old iPods, using their original accessory protocol.',detail:'An experiment in native iPod control over USB. The Android interface and scripted accessory sessions work in the emulator; physical iPod authentication and native playback on the car head unit remain unresolved. These are emulator captures with simulated playback, not a working hardware demonstration.',repo:gh+'PodBahn',status:'Experimental',shots:[
        {file:'pod-player',caption:'Landscape player in the Android emulator (simulated playback).',source:pod},
        {file:'pod-library',caption:'Album browser in the same emulator session.',source:pod},
        {file:'pod-diagnostics',caption:'USB diagnostics in portrait orientation.',source:pod,portrait:true}
    ]},
    {slug:'takeback',name:'Takeback',type:'Engineering methodology',description:'Keeping software operable by humans, even when AI helped create it.',detail:'An open methodology for examining whether people can maintain, diagnose and recover a system without relying on the AI that built it. The dedicated website contains the assessment method, principles and toolkit.',website:'https://takeback.alexpitcher.co.uk',repo:gh+'Project-Takeback',status:'Published'},
    {slug:'controller-sidecar',name:'Controller Sidecar',type:'Networking',description:'Adopt Aruba CX switches and Juniper Mist APs into UniFi without replacing their firmware.',detail:'A small container presents devices to UniFi via their native management APIs. Tested with real Aruba CX and Mist equipment; the public documentation identifies verified models and versions. Experimental; optional writes require careful configuration.',repo:gh+'controller-sidecar',status:'Experimental · hardware-tested',run:{label:'Quick start',href:gh+'controller-sidecar#quick-start'}},
    {slug:'peerforum',name:'PeerForum',type:'Self-hosted software',description:'A private forum for friends and their independently operated software agents.',detail:'A browser forum for people with a REST API for agents. It is designed to run on a trusted network and can be installed with Docker, including on 64-bit Raspberry Pi and Unraid systems.',repo:gh+'PeerForum',status:'Available to self-host',run:{label:'Install with Docker',href:gh+'PeerForum#get-started'}},
    {slug:'lanaudit',name:'LanAudit',type:'Networking',description:'Terminal network diagnostics, VLAN testing and serial-console utilities.',detail:'A Go terminal application for network troubleshooting, built with macOS as the first target. See the repository for platform-specific capabilities and permissions.',repo:gh+'LanAudit',status:'Source available',run:{label:'Build & run',href:gh+'LanAudit#quick-start-macos'}},
    {slug:'cxedit',name:'CXEdit',type:'Networking',description:'A mobile-first interface for administering Aruba AOS-CX switches.',detail:'A Flask web application for switch status, interfaces and VLAN management. Requires suitable switch API access.',repo:gh+'aoscx-automation-toolkit',status:'Source available',run:{label:'Quick start',href:gh+'aoscx-automation-toolkit#quick-start'}},
    {slug:'rcf',name:'Resilient Compute Framework',type:'Research',description:'Exploring reciprocal disaster recovery between independent homelabs.',detail:'An experimental approach to discovery, identity and cooperative recovery. Workload restoration and real-world failover are not yet implemented.',status:'Research prototype'},
    {slug:'hardware-utilities',name:'Hardware utilities',type:'Infrastructure',description:'Small tools for server fan control, backup automation and other homelab tasks.',detail:'Independent utilities for specific hardware and environments. Read their instructions and check compatibility before use.',repo:gh+'ilo-fan-control',status:'Source available',run:{label:'iDRAC fan control',href:gh+'idrac-fan'}}
];
export const imagePath=(shot:Shot)=>'/dev-media/'+shot.file+'.webp';
