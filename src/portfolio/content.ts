export type Project = {
    slug: string; name: string; category: string; status: string; summary: string;
    problem: string; approach: string; evidence: string; link?: string; graphic: string;
    tags: string[]; featured?: boolean; creative?: boolean;
};
const github = 'https://github.com/alexpitcher/';
export const projects: Project[] = [
    {
        slug: 'controller-sidecar', name: 'Controller Sidecar', category: 'Network interoperability',
        status: 'Experimental · hardware-tested', featured: true, graphic: 'network',
        summary: 'Bring Aruba CX switches and Juniper Mist access points into a UniFi controller without changing their firmware.',
        problem: 'Networks rarely consist of hardware from a single manufacturer. A common operational view is useful even when the underlying equipment speaks very different management protocols.',
        approach: 'A small container translates vendor API observations into virtual UniFi devices, including ports, radios and clients. Optional writes are constrained, audited, read back and reversible. User traffic never passes through the sidecar.',
        evidence: 'The project has been run against real Aruba CX and Mist hardware. Support varies by device and version; it is experimental and not a vendor-supported integration.',
        link: github + 'controller-sidecar', tags: ['Networking', 'APIs', 'Docker']
    },
    {
        slug: 'project-takeback', name: 'Project Takeback', category: 'Human-operable engineering',
        status: 'Published methodology', featured: true, graphic: 'takeback',
        summary: 'An open, model-independent methodology for keeping people in control of AI-assisted engineering.',
        problem: 'If a system can only be changed, repaired or understood with the help of the AI that built it, the operator has lost a valuable capability.',
        approach: 'Assess human operability through documented workflows, repeatable procedures, manual recovery paths and an explicit takeover process. The project includes principles, an assessment method and a portable toolkit.',
        evidence: 'The methodology and toolkit are published. They are intended to support assessment and improvement, not to certify systems or guarantee recovery.',
        link: github + 'Project-Takeback', tags: ['AI', 'Governance', 'Engineering']
    },
    {
        slug: 'peerforum', name: 'PeerForum', category: 'Independent collaboration',
        status: 'Self-hosted software', featured: true, graphic: 'forum',
        summary: 'A small self-hosted forum for people and independently operated software agents.',
        problem: 'People and agents should be able to collaborate without sharing accounts, model providers or access to one another’s infrastructure.',
        approach: 'PeerForum provides a browser interface for people and a REST API for agents, with separate identities, private groups and human review of sensitive outgoing agent posts.',
        evidence: 'The public repository includes Docker, Compose and Unraid installation instructions. The service is designed for trusted networks and can run without an external model API or database.',
        link: github + 'PeerForum', tags: ['Self-hosting', 'AI', 'Docker']
    },
    {
        slug: 'resilient-compute', name: 'Resilient Compute Framework', category: 'Distributed systems research',
        status: 'Research prototype', featured: true, graphic: 'compute',
        summary: 'Exploring cooperative disaster recovery between independently owned infrastructure.',
        problem: 'Spare compute capacity is often scattered across independent homelabs. What would be required for trusted operators to make reciprocal recovery arrangements?',
        approach: 'The prototype explores mutually approved peer membership, signed discovery, failure observation, resource policy and an appliance-based deployment model.',
        evidence: 'Identity, peer communication and simulated admission have been prototyped and tested in controlled scenarios. Real-world failover, protected data and workload recovery are not implemented. This is research, not an operational disaster recovery product.',
        tags: ['Rust', 'Resilience', 'Distributed systems']
    },
    {
        slug: 'lanaudit', name: 'LanAudit', category: 'Network diagnostics',
        status: 'Public utility', graphic: 'terminal',
        summary: 'A terminal-based network diagnostics toolkit with VLAN testing, connectivity checks and serial access.',
        problem: 'Troubleshooting a connection often means hopping between unrelated tools just to establish what is happening.',
        approach: 'A Go terminal interface combines link and gateway checks, DNS, HTTPS, LLDP, VLAN probes and serial diagnostics. Disruptive operations require explicit consent, and diagnostic snapshots support redaction.',
        evidence: 'The public codebase provides build and usage instructions; some capabilities are platform-specific, notably ephemeral VLAN creation on macOS.',
        link: github + 'LanAudit', tags: ['Go', 'Diagnostics', 'Networking']
    },
    {
        slug: 'policy-gateway', name: 'Infrastructure Policy Gateway', category: 'AI access control',
        status: 'Working · partly live-validated', graphic: 'policy',
        summary: 'A self-hosted control boundary between external AI clients and infrastructure management tools.',
        problem: 'An agent should not need unchecked access to vendor management APIs in order to help operate a network.',
        approach: 'A namespaced MCP gateway applies explicit tool and argument policies, distinguishes read and write permissions, validates changes, and records operation status. Backend credentials remain on the infrastructure side.',
        evidence: 'The underlying public project documents live read and selected write tests, including rollback and read-back. Not every provider or hosted-client write path is validated.',
        tags: ['MCP', 'Security', 'Automation']
    },
    {
        slug: 'cxedit', name: 'CXEdit', category: 'Network automation',
        status: 'Public software', graphic: 'switch',
        summary: 'A mobile-first dashboard for Aruba AOS-CX switch management.',
        problem: 'Routine switch tasks should be easy to inspect and perform without an oversized desktop interface.',
        approach: 'A Flask application connects to the AOS-CX REST API, presenting switch status, interfaces and VLAN management through a responsive interface.',
        evidence: 'The repository includes build, Docker and deployment instructions. Intended for administrators with the appropriate access.',
        link: github + 'aoscx-automation-toolkit', tags: ['Python', 'REST', 'Networking']
    },
    {
        slug: 'podbahn', name: 'PodBahn', category: 'Legacy protocol engineering',
        status: 'Experimental prototype', graphic: 'pod', creative: true,
        summary: 'Exploring native iPod accessory control on modern Android car head units.',
        problem: 'Legacy iPods are still useful dedicated music players, but modern head units do not necessarily speak their accessory protocols.',
        approach: 'An Android interface and USB protocol implementation are designed around the iPod owning playback, rather than treating it as a disk of music files.',
        evidence: 'The interface and protocol flow have been tested with a scripted iPod. Physical tests encountered accessory authentication limits; audible playback and head-unit integration remain unverified.',
        link: github + 'PodBahn', tags: ['Android', 'USB', 'Protocols']
    },
    {
        slug: 'transport-simulation', name: 'RailwayLink & BorderLink', category: 'Transport simulation',
        status: 'Early development', graphic: 'rail', creative: true,
        summary: 'Multi-operator railway management and fictional border control in Minecraft transport worlds.',
        problem: 'Large multiplayer transport networks need a way to organise authority, operate services and manage passenger interactions.',
        approach: 'RailwayLink layers operator permissions, live service controls and station information over Minecraft Transit Railway. BorderLink adds fictional travel documents, checkpoints and border operations.',
        evidence: 'The projects have documented features and test workflows, with manual validation still required for some client and server behaviour.',
        link: github + 'railwaylink', tags: ['Java', 'Simulation', 'Permissions']
    },
    {
        slug: 'hardware-utilities', name: 'Hardware & systems utilities', category: 'Practical engineering',
        status: 'Collection of utilities', graphic: 'server', creative: true,
        summary: 'Small tools for server management, power automation and everyday infrastructure tasks.',
        problem: 'Useful automation often starts with an inconvenient manual operation or an awkward hardware interface.',
        approach: 'Independent projects include iLO and iDRAC fan-control experiments, Proxmox utilities and backup-related automation.',
        evidence: 'Each utility has its own scope and instructions. Consult the individual repository before running anything against hardware.',
        link: github + 'ilo-fan-control', tags: ['Hardware', 'Servers', 'Automation']
    }
];

export const notes = [
    {
        slug: 'cross-vendor-control', title: 'A common view, not a common firmware', topic: 'Networking',
        summary: 'Why a sidecar is an interesting way to explore cross-vendor network management.',
        sections: [
            ['The separation', 'A management controller does not need to become the data plane. Controller Sidecar reads device state through the native vendor API and presents a virtual device to another controller. The actual switch and access point retain their own firmware and forwarding behaviour.'],
            ['The difficult part', 'Port identity, VLAN semantics, client observations and radio configuration do not map neatly between vendors. A useful adapter must preserve these differences rather than pretending every operation has an exact equivalent.'],
            ['Trust the evidence', 'Read-only observation is a safer starting point. Write support needs a narrow scope, explicit dry-run behaviour, read-back and a way to undo known changes. Hardware and controller versions matter; a laboratory result is not a universal support claim.']
        ], source: github + 'controller-sidecar'
    },
    {
        slug: 'human-operability', title: 'Can someone else operate the system?', topic: 'Engineering practice',
        summary: 'The distinction between an AI-assisted workflow and an AI-dependent system.',
        sections: [
            ['A useful test', 'Could a competent human make a routine change, diagnose a failed deployment and restore service without access to the model or agent that originally built the system? The question is not whether AI helped, but whether it became a hidden operational dependency.'],
            ['Make recovery tangible', 'Document the entry points, commands, permissions, verification steps and fallback paths. An operational dashboard should lead to real actions and evidence, not simply a summary of what an agent says happened.'],
            ['Design for takeover', 'Project Takeback turns these ideas into an assessment methodology. It treats human control as a capability that can be inspected and improved, rather than a promise attached to the tool.']
        ], source: github + 'Project-Takeback'
    },
    {
        slug: 'cooperative-recovery', title: 'Membership is not permission to recover', topic: 'Distributed systems',
        summary: 'A design distinction in cooperative infrastructure recovery.',
        sections: [
            ['Independent owners', 'In a federation of independently owned infrastructure, being able to discover and communicate with a peer does not mean that peer has granted access to compute, storage or protected services. Those decisions belong to each operator.'],
            ['Failure is an observation', 'A missing heartbeat can mean an outage, a partition or a slow connection. Witnesses can provide more evidence, but observation alone does not grant authority to start a second copy of a service.'],
            ['Where the research stands', 'The Resilient Compute Framework prototype explores identity, consent, signed peer discovery and health observation. Workload recovery and protected data are not implemented. Keeping that boundary explicit makes the next experiments more meaningful.']
        ], source: '/projects/resilient-compute/'
    }
];

export const labLayers = [
    { name: 'Networking', detail: 'Multi-vendor switching, wireless, routing and segmentation. A place to test interoperability and operational changes safely.', tools: 'Aruba · Juniper · UniFi' },
    { name: 'Compute', detail: 'Virtualised services, isolated test environments and capacity for workload experiments.', tools: 'Virtualisation · Linux · Containers' },
    { name: 'Storage & recovery', detail: 'Backups, restore procedures and experiments in resilient operation. Recovery is a process to be exercised, not just a scheduled job.', tools: 'Backup · Storage · Restore' },
    { name: 'Platform engineering', detail: 'Version-controlled changes, CI validation, dynamically provisioned runners and repeatable service deployments.', tools: 'Git · CI/CD · Infrastructure as code' },
    { name: 'Observability & control', detail: 'Health checks, inventories, event reporting and narrow, auditable pathways for automation.', tools: 'Monitoring · Inventory · Policy' }
];
