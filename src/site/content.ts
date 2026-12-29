import { GH, Step, TAKEBACK } from './projects';
export const LINKEDIN = 'https://www.linkedin.com/in/alex-pitcher-505376214/';
export const SITE = 'https://alexpitcher.co.uk';
export const EMAIL = 'website@alexpitcher.co.uk';

/** Newest first. Shown as "Lately" on the homepage and the blog. */
export const recent: { date: string; iso: string; name: string; what: string; href: string }[] = [
    { date: '29 Dec', iso: '2026-12-29', name: 'PeerForum', what: 'Sets itself up on first start, with one image for 64-bit PCs and Raspberry Pi', href: '/projects/peerforum/' },
    { date: '29 Dec', iso: '2026-12-29', name: 'Takeback', what: 'The methodology, toolkit and website are public', href: TAKEBACK },
    { date: '27 Dec', iso: '2026-12-27', name: 'PodBahn', what: 'First tests with a real iPod nano written up: it answers, then asks for authentication', href: GH + '/PodBahn/blob/main/docs/authentication.md' },
    { date: '25 Dec', iso: '2026-12-25', name: 'BorderLink 0.1.0', what: 'Tested builds now publish themselves, and a second person in a gate sets off the alarm', href: '/projects/borderlink/' },
    { date: '22 Dec', iso: '2026-12-22', name: 'RailwayLink 0.1.3', what: 'Rolling Stock Studio: a full-screen showroom for every installed train', href: '/projects/railwaylink/' },
    { date: '15 Dec', iso: '2026-12-15', name: 'Colony Caretaker 1.1.1', what: 'Packaged for anyone running a MineColonies server', href: '/projects/colony-caretaker/' },
    { date: '13 Dec', iso: '2026-12-13', name: 'Controller Sidecar 0.3.0', what: 'More Aruba switches, ArubaOS 8 access points, and crash reports that survive a restart', href: '/projects/controller-sidecar/' }
];

export type Post = { slug: string; title: string; topic: string; date: string; dateText: string; summary: string; field: [string, string]; sections: [string, string][]; related: [string, string] };
/** Newest first. Each post becomes /blog/<slug>/. */
export const posts: Post[] = [
    {
        slug: 'cross-vendor-control', title: 'A common view, not a common firmware', topic: 'Networking', date: '2026-12-29', dateText: '29 December 2026', field: ['#1668e3', '#fff'],
        summary: 'A management controller doesn’t need to sit in the path of your traffic. Why Controller Sidecar reads each vendor’s own API and leaves the hardware alone.',
        sections: [
            ['The separation', 'A management controller does not need to become the data plane. Controller Sidecar reads device state through the native vendor API and presents a virtual device to another controller. The actual switch and access point retain their own firmware and forwarding behaviour.'],
            ['The difficult part', 'Port identity, VLAN semantics, client observations and radio configuration do not map neatly between vendors. A useful adapter must preserve these differences rather than pretending every operation has an exact equivalent.'],
            ['Trust the evidence', 'Read-only observation is a safer starting point. Write support needs a narrow scope, explicit dry-run behaviour, read-back and a way to undo known changes. Hardware and controller versions matter; a laboratory result is not a universal support claim.']
        ], related: ['Controller Sidecar', '/projects/controller-sidecar/']
    },
    {
        slug: 'human-operability', title: 'Can someone else operate the system?', topic: 'Engineering practice', date: '2026-12-29', dateText: '29 December 2026', field: ['#17382f', '#fbf6ea'],
        summary: 'Could a competent person make a routine change, find a failed deployment and restore service without the AI that built it?',
        sections: [
            ['A useful test', 'Could a competent human make a routine change, diagnose a failed deployment and restore service without access to the model or agent that originally built the system? The question is not whether AI helped, but whether it became a hidden operational dependency.'],
            ['Make recovery tangible', 'Document the entry points, commands, permissions, verification steps and fallback paths. An operational dashboard should lead to real actions and evidence, not simply a summary of what an agent says happened.'],
            ['Design for takeover', 'Project Takeback turns these ideas into an assessment methodology. It treats human control as a capability that can be inspected and improved, rather than a promise attached to the tool.']
        ], related: ['Takeback', TAKEBACK]
    },
    {
        slug: 'cooperative-recovery', title: 'Membership is not permission to recover', topic: 'Distributed systems', date: '2026-12-29', dateText: '29 December 2026', field: ['#c2ccdf', '#0b1733'],
        summary: 'Finding a peer doesn’t mean it has agreed to run your services. A missing heartbeat isn’t authority to start a second copy.',
        sections: [
            ['Independent owners', 'In a federation of independently owned infrastructure, being able to discover and communicate with a peer does not mean that peer has granted access to compute, storage or protected services. Those decisions belong to each operator.'],
            ['Failure is an observation', 'A missing heartbeat can mean an outage, a partition or a slow connection. Witnesses can provide more evidence, but observation alone does not grant authority to start a second copy of a service.'],
            ['Where the research stands', 'The Resilient Compute Framework prototype explores identity, consent, signed peer discovery and health observation. Workload recovery and protected data are not implemented. Keeping that boundary explicit makes the next experiments more meaningful.']
        ], related: ['Resilient Compute Framework', '/projects/resilient-compute/']
    }
];

export const layers: { name: string; detail: string; tools: string; projects: [string, string][] }[] = [
    { name: 'Networking', detail: 'Switching, wireless, routing and segmentation across several vendors. Interoperability gets tested here before anything depends on it.', tools: 'Aruba, Juniper, UniFi', projects: [['Controller Sidecar', '/projects/controller-sidecar/'], ['LanAudit', '/projects/lanaudit/']] },
    { name: 'Compute', detail: 'Virtual machines and containers, with isolated environments for experiments and room for real workloads.', tools: 'Virtualisation, Linux, containers', projects: [['Proxmox PCI Tools', '/projects/proxmox-pci-tools/'], ['iLO Control', '/projects/ilo-control/']] },
    { name: 'Storage and recovery', detail: 'Backups, and practice at restoring them. Recovery is a process to exercise, not a scheduled job to trust.', tools: 'Backup, storage, restore', projects: [['PBS Power Automation', '/projects/pbs-power-automation/'], ['walNUT', '/projects/walnut/']] },
    { name: 'Automation', detail: 'Changes live in version control, get checked before they run, and are deployed the same way each time.', tools: 'Git, CI/CD, infrastructure as code', projects: [['CME Tools API', '/projects/cme-tools-api/']] },
    { name: 'Monitoring and control', detail: 'Health checks, inventory, event reporting, and narrow, audited routes for anything automated.', tools: 'Monitoring, inventory, policy', projects: [['Infrastructure Policy Gateway', '/projects/policy-gateway/'], ['Takeback', TAKEBACK]] }
];
export const pipeline: [string, string][] = [['Propose', 'Put the change in version control'], ['Validate', 'Run the checks and review it'], ['Provision', 'Apply it in a controlled way'], ['Verify', 'Read it back and check its health'], ['Operate', 'Monitor it, and recover it when it breaks']];

const D = GH + '/railwaylink/blob/main/docs/';
export const rail = {
    features: [["Companies and staff", "Set up railway companies with administrators and dispatchers. Each one owns its depots, routes and stations, and nobody else can edit them."], ["Live service control", "Hold, release, cancel or reinstate real departures. Withdraw a running train, clear or deploy a depot, or change how long trains wait at a station."], ["The control desk", "Three screens you sit at in the world: departures, a live map, and controls for whatever you’ve selected."], ["Boards and announcements", "Station boards show the railway’s own arrival predictions. Players nearby hear about confirmed holds, cancellations and late departures."], ["Rolling Stock Studio", "A full-screen 3D showroom for every installed train, inside and out. Open it from the siding you’re editing, choose the number of cars and save."], ["Interchanges", "Walking links between stations, and the onward connections they allow."]] as [string, string][],
    decisions: [["One railway, one simulation", "Minecraft Transit Railway keeps charge of movement, signalling, timetables and doors. RailwayLink asks it to act, then reads back what happened. It never runs a second simulation alongside.", "architecture.md", "Architecture"], ["A hold belongs to one departure", "The departure list repeats every game day, and a new timetable can put a different train in the same slot. So each hold or cancellation is pinned to the departure it was made for. If that departure changes, the control is dropped and logged.", "operations.md", "Operations"], ["Nobody owns the track", "Track ownership was built, then removed in December 2026. Every service has to cross shared rails to reach a station, so companies own stations, depots and routes instead.", "track-authority.md", "Track authority"], ["Boards don’t guess", "A held train has no honest departure time. Its prediction comes off the board, which says that trains are held until service is restored.", "operations.md", "Operations"]].map(([title, text, file, label]) => ({ title, text, href: D + file, label })),
    roles: ["Server admin", "Company admin", "Dispatcher", "Everyone else"],
    permissions: [["Hold, cancel or withdraw your own trains", ["Yes", "Yes", "Yes", "No"]], ["Hold another company’s train at your station", ["Yes", "By agreement", "By agreement", "No"]], ["Grant agreements and link interchanges", ["Any company", "Own company", "No", "No"]], ["Add or remove staff", ["Any company", "Own company", "No", "No"]], ["Create or delete companies", ["Yes", "No", "No", "No"]]] as [string, string[]][],
    steps: [{"text": "Set up Minecraft 1.20.1 with Forge 47.4.28 and Java 17, then add Minecraft Transit Railway 4.0.5."}, {"text": "Download the jar and put it in your mods folder.", "link": ["Download 0.1.3", GH + "/railwaylink/releases/tag/v0.1.3"]}, {"text": "In the game, take a Railway Administration block, place it and right-click.", "cmd": "/give @s railwaylink:railway_admin"}, {"text": "Create a company, add its staff, then assign its depots and stations.", "cmd": "/railwaylink operator create"}] as Step[],
    docs: [["Rolling Stock Studio", "rolling-stock-studio.md"], ["Roles and permissions", "permissions.md"], ["Station boards", "station-board.md"], ["Interchanges", "interchanges.md"]].map(([t, f]) => [t, D + f]) as [string, string][]
};
