export const GH = 'https://github.com/alexpitcher';
export const TAKEBACK = 'https://takeback.alexpitcher.co.uk';
const MTR = 'https://modrinth.com/mod/minecraft-transit-railway';
const g = (repo: string) => GH + '/' + repo;

export type Section = { h: string; p?: string[]; list?: string[] };
export type Step = { text: string; cmd?: string; link?: [string, string] };
export type TestTable = { caption: string; rows: [string, string, boolean][] };
export type Project = {
    slug: string;
    name: string;
    /** One line for the index, project list and search results. */
    summary: string;
    tech: string;
    version?: string;
    repo?: string;
    /** Set when the project has its own website, which is then its main link. */
    website?: string;
    /** Header colour and text colour. */
    field?: [string, string];
    lead: string;
    /** Label, value, and where the value links to if it's another project. */
    facts: [string, string, string?][];
    sections: Section[];
    tested?: TestTable;
    install?: { title: string; steps: Step[]; more: string; moreLabel: string };
    links?: [string, string][];
    shots?: string[];
};
export type Group = { name: string; id: string; colour: string; projects: Project[] };

export const groups: Group[] = [
    { name: 'Networking', id: 'networking', colour: '#1668e3', projects: [
        {
            slug: 'controller-sidecar', name: 'Controller Sidecar', tech: 'Go', version: '0.3.0', repo: g('controller-sidecar'),
            field: ['#1668e3', '#fff'],
            summary: 'Shows Aruba CX switches and Juniper Mist access points in UniFi as adopted devices',
            lead: 'See an Aruba CX switch and Juniper Mist access points in your UniFi controller, next to everything else you run.',
            facts: [['Version', '0.3.0'], ['Runs on', 'Linux with Docker, amd64 or arm64'], ['Checked with', 'UniFi Network 11.1.61'], ['Licence', 'MIT'], ['State', 'Experimental']],
            shots: ['side-topology', 'side-doctor', 'side-switch', 'side-ap'],
            sections: [
                { h: 'Why it exists', p: ['Networks rarely come from one manufacturer. A single view of all of it is useful, even when the equipment underneath speaks very different management protocols.'] },
                { h: 'How it works', p: ['One small container reads each device through its vendor’s own API, then speaks UniFi’s inform protocol to your controller as a virtual switch and access point. You get the real ports, PoE, radios and clients.', 'Nothing is flashed or installed on the devices, and no user traffic passes through the container.'] },
                { h: 'Making changes from UniFi', p: ['Writing is optional and off by default. When it’s on, you can change port names, PoE, speed and VLANs on the switch, and channels, power and Wi-Fi networks on the access point.', 'Each write is dry-run first, logged, read back and reversible. The uplink, the management path, firmware and routing are always out of bounds.'] },
                { h: 'What to know first', p: ['It adds devices to your controller, so don’t point it at one you can’t afford to disturb. In 0.3.0 a dry run also overstates VLAN, link and Wi-Fi changes, counting settings the device already has.'] }
            ],
            tested: { caption: 'What it has been run against', rows: [['Aruba CX 6300M', 'Real switch', true], ['Juniper Mist AP45, AP47', 'Real access points', true], ['Aruba AP-305', 'Read through a Mobility Controller', true], ['Juniper EX', 'Virtual switch only', false], ['Aruba Instant, Nokia Beacon', 'Written, not verified', false]] },
            install: { title: 'Run it', steps: [
                { text: 'Copy the Compose file from the quick start and fill in your controller and device addresses. Leave writes off.' },
                { text: 'Start it, then read the log. The first start stops on purpose and shows you the switch’s certificate fingerprint to confirm.', cmd: 'sudo docker compose up -d' },
                { text: 'Add the fingerprint, start it again, and adopt the pending devices in UniFi.' },
                { text: 'Ask it to check itself. Each failure names its fix.', cmd: 'sudo docker compose exec controller-sidecar /usr/local/bin/controller-sidecar doctor' }
            ], more: g('controller-sidecar#quick-start'), moreLabel: 'Full quick start' },
            links: [['Supported models', g('controller-sidecar/blob/main/docs/24-support-matrix.md')], ['Evidence log', g('controller-sidecar/blob/main/docs/11-evidence-log.md')], ['Releases', g('controller-sidecar/releases')], ['Report a problem', g('controller-sidecar/issues')]]
        },
        {
            slug: 'smb-security-auditor', name: 'SMB Network Security Auditor', tech: 'Python', field: ['#e4f4ef', '#0b1733'],
            summary: 'Checks Cisco and Aruba switch configurations against a fixed set of security rules',
            lead: 'Export a switch’s configuration, upload it, and find out what’s unsafe about it and how to fix it.',
            facts: [['What it is', 'My final-year project'], ['Won', 'Best final project prize'], ['Reads', 'Cisco IOS, Aruba AOS-CX'], ['Built with', 'Python, Streamlit'], ['Source', 'Not published']],
            shots: ['audit-findings', 'audit-config'],
            sections: [
                { h: 'Why it exists', p: ['Small businesses often have a managed switch and nobody whose job is to look after it. It was set up once, perhaps with a default password or Telnet left on, and it still works, so nobody looks.'] },
                { h: 'What it does', p: ['It reads the text a switch prints when you ask for its configuration, and checks it against 19 rules. You get a list of what’s wrong, in order of severity, with the reason and the fix.', 'Everything runs on your own computer. It never connects to the switch.'] }
            ]
        },
        {
            slug: 'lanaudit', name: 'LanAudit', tech: 'Go', repo: g('LanAudit'), field: ['#cfe2fb', '#0b1733'],
            summary: 'Terminal network diagnostics: link, DNS, VLANs, LLDP and a serial console',
            lead: 'Plug into an unknown port and find out what it is, from one terminal app.',
            facts: [['Built with', 'Go 1.22 or newer'], ['Best on', 'macOS'], ['State', 'Source available'], ['Last changed', 'February 2026']],
            shots: ['lan-serial', 'lan-diagnostics', 'lan-lldp', 'lan-picker'],
            sections: [
                { h: 'Why it exists', p: ['Troubleshooting a connection often means hopping between unrelated tools just to establish what’s happening.'] },
                { h: 'What it does', list: ['Checks the link, the gateway, DNS and HTTPS, then suggests what to look at next', 'Finds neighbours over LLDP', 'Creates a temporary VLAN interface, tests DHCP on it and cleans up afterwards (macOS)', 'Opens a serial console, works out the baud rate and recognises the device', 'Scans the gateway, runs a speed test, and saves a snapshot of the network as JSON'] },
                { h: 'What to know first', p: ['It’s for networks you’re allowed to test. Anything disruptive asks for consent first and is written to a log. Snapshots can have the sensitive parts removed.', 'VLAN tests and packet capture need root.'] }
            ],
            install: { title: 'Build it', steps: [
                { text: 'Get the source.', cmd: 'git clone https://github.com/alexpitcher/LanAudit.git' },
                { text: 'Build and start it from the LanAudit folder.', cmd: 'make build && make run' },
                { text: 'Or skip the interface and get JSON.', cmd: './bin/lanaudit --headless --iface en0' }
            ], more: g('LanAudit#quick-start-macos'), moreLabel: 'Readme' }
        },
        {
            slug: 'cxedit', name: 'CXEdit', tech: 'Python', repo: g('aoscx-automation-toolkit'), field: ['#8fc1ff', '#0b1733'],
            summary: 'Phone-first dashboard for Aruba AOS-CX switches',
            lead: 'Check a switch, change a VLAN or edit an interface from your phone.',
            facts: [['Built with', 'Python 3.10 or newer, Flask'], ['Works with', 'Aruba AOS-CX, REST API on'], ['State', 'Source available'], ['Last changed', 'September 2025']],
            shots: ['cx-desktop', 'cx-vlan', 'cx-interface'],
            sections: [
                { h: 'Why it exists', p: ['Routine switch jobs should be easy to look at and do without an oversized desktop interface.'] },
                { h: 'How it works', p: ['A small Flask app talks to the switch’s REST API and shows its status, interfaces and VLANs in a layout made for a phone. There’s a plain desktop view too.'] },
                { h: 'What to know first', p: ['It’s for administrators who already have access to the switch. It holds switch credentials, so keep it on a trusted network.'] }
            ],
            install: { title: 'Run it', steps: [
                { text: 'Get the source and copy .env.example to .env with your switch login.', cmd: 'git clone https://github.com/alexpitcher/aoscx-automation-toolkit.git' },
                { text: 'Start it from that folder.', cmd: 'docker compose up --build -d' },
                { text: 'Open it on your phone, at port 5001 on that machine.' }
            ], more: g('aoscx-automation-toolkit#quick-start'), moreLabel: 'Quick start' }
        },
        {
            slug: 'cme-tools-api', name: 'CME Tools API', tech: 'Python', repo: g('cme-tools-api'), field: ['#0b1733', '#fff'],
            summary: 'Plan, check and apply changes on a Cisco phone router, with a copy before and after',
            lead: 'Change a Cisco phone system through an API that has to plan the change before it makes it.',
            facts: [['Built for', 'Cisco Unified CME'], ['Router', 'Cisco 2901, IOS 15.7'], ['Built with', 'Python, FastAPI'], ['Last changed', 'February 2026']],
            sections: [
                { h: 'Why it exists', p: ['It’s a safe back end for an AI agent looking after an old phone router. The agent can ask for a change, but it can’t type whatever it likes into the router.'] },
                { h: 'How a change happens', p: ['A request to change a phone or a speed dial returns a plan. Nothing happens to the router until that plan has been validated and then applied.', 'The configuration is saved to Git before and after each change, so there’s always a known copy to go back to.'] },
                { h: 'The limits it enforces', list: ['Commands are checked against allow and deny lists', 'Every router endpoint needs an API key', 'SSH sessions are reused and locked, so two changes can’t overlap'] }
            ],
            install: { title: 'Run it', steps: [
                { text: 'Get the source, copy .env.example to .env, and add your router and API key.', cmd: 'git clone https://github.com/alexpitcher/cme-tools-api.git' },
                { text: 'Start it from that folder.', cmd: 'docker compose up -d' },
                { text: 'Check that it’s up.', cmd: 'curl http://localhost:8000/health' }
            ], more: g('cme-tools-api#readme'), moreLabel: 'API reference' },
            links: [['CME Automation: run it from Discord', g('cme-automation')]]
        },
        {
            slug: 'netbox-cli', name: 'NetBox CLI', tech: 'Python', repo: g('netbox-cli'), field: ['#d7deeb', '#0b1733'],
            summary: 'The start of a NetBox command line that plans changes before making them',
            lead: 'Describe a change to your racks, review the plan, then commit it. That’s the idea. The code isn’t there yet.',
            facts: [['Built with', 'Python 3.11 or newer'], ['State', 'Scaffold, not usable yet'], ['Last changed', 'November 2025']],
            sections: [
                { h: 'The idea', p: ['Say “install a new switch in rack R1”. The tool reads what’s in NetBox, asks a model for a structured plan, checks it against NetBox’s own schema and shows you the difference. Only then can you commit it.'] },
                { h: 'Where it stands', p: ['The commands, configuration and plan format exist. Reading from NetBox, planning and writing are still placeholders, so running it won’t change anything.'] }
            ]
        },
        {
            slug: 'policy-gateway', name: 'Infrastructure Policy Gateway', tech: 'Python', field: ['#0b1733', '#fff'],
            summary: 'Explicit read and write rules between AI clients and network management tools',
            lead: 'An AI client shouldn’t need unchecked access to a network’s management tools to be useful.',
            facts: [['State', 'Working, partly tested live'], ['Built with', 'Python 3.12 or newer'], ['Speaks', 'Model Context Protocol']],
            sections: [
                { h: 'Why it exists', p: ['There are now servers that let an AI client manage network equipment. They’re useful, and they tend to offer everything the login allows. An assistant that only needs to look up a port can also delete a wireless network.'] },
                { h: 'How it works', p: ['A gateway sits between outside AI clients and the management tools. Each tool runs as its own process, and the client only ever talks to the gateway. It applies explicit rules to each tool and its arguments, keeps read and write permissions separate, validates changes and records how each operation went.', 'Credentials stay on the infrastructure side. The client never holds them.'] },
                { h: 'What’s been shown', p: ['Reads and a selection of writes have been tested live, including rollback and reading the result back. Not every provider or write path has been validated.'] }
            ]
        }
    ] },
    { name: 'Software and AI', id: 'software', colour: '#8fc1ff', projects: [
        {
            slug: 'project-takeback', name: 'Takeback', tech: 'Method', repo: g('Project-Takeback'), website: TAKEBACK, field: ['#17382f', '#fbf6ea'],
            summary: 'A guide for checking you can still run what your AI built',
            lead: 'Pick one job you normally leave to AI. Do it yourself, using only the written instructions. Fix whatever stops you.',
            facts: [['What it is', 'A guide and a worksheet'], ['Its home', 'takeback.alexpitcher.co.uk'], ['Works with', 'Any AI model, or none'], ['Licence', 'MIT']],
            sections: [
                { h: 'What it is', p: ['Takeback is a guide and a worksheet, with nothing to install. You choose a job that matters, such as restoring a backup, and try it on a test copy without AI. Then you try again from a run that stopped halfway.', 'If you’d rather start with an agent, Takeback includes instructions that have it inspect your project and report the gaps without changing anything.'] },
                { h: 'On a small app that AI built', p: ['Plant Log is a tiny app that remembers when you watered your plants. AI wrote it for this example, with one common mistake left in on purpose. Change its title, update it, and your list is gone. Nothing warns you.', 'With Takeback, you and the agent find that on a test copy. The list was saved inside a container, which Docker throws away on every update. You add the two lines that keep it in a folder on your computer, and write one page about how the app works. Then you do the job again from your notes, without the agent.'] },
                { h: 'On a real project', p: ['PeerForum is my self-hosted forum. I had an agent follow its README on a test copy, to see whether its owner could get last night’s posts back if it broke.', 'The README had one sentence about restoring a backup and no commands. After a crash, the obvious way ran without an error and restored nothing. The tested command is now in the README.'] },
                { h: 'What changes in how you work', list: ['Before you call AI’s work done, you try one important job from the instructions', 'When something breaks, you follow steps that have already been tried', 'When an agent stops halfway, you know where to look and what’s safe to do next', 'AI can still do the job next time'] },
                { h: 'What it isn’t', p: ['It isn’t against AI, and it doesn’t limit what your agents can do. It won’t certify a system or guarantee that a recovery will work.'] }
            ],
            links: [['The Plant Log example, step by step', TAKEBACK + '/example/'], ['The PeerForum test in full', TAKEBACK + '/peerforum/'], ['Plant Log’s code, before and after', g('Project-Takeback/tree/main/examples/plant-log')], ['Get the worksheet and agent instructions', TAKEBACK + '/toolkit/'], ['The full method', TAKEBACK + '/method/'], ['Taking over a half-finished job', TAKEBACK + '/takeover/'], ['The principles', TAKEBACK + '/principles/']]
        },
        {
            slug: 'peerforum', name: 'PeerForum', tech: 'Docker', repo: g('PeerForum'), field: ['#e4f4ef', '#0b1733'],
            summary: 'A small self-hosted forum for friends and their software agents',
            lead: 'A small forum for you, your friends and everyone’s software agents.',
            facts: [['Runs on', '64-bit PC or Raspberry Pi, Unraid'], ['Needs', 'Docker'], ['Built with', 'Python, standard library only'], ['Licence', 'MIT']],
            shots: ['peer-review', 'peer-debug', 'peer-real', 'peer-front', 'peer-admin'],
            sections: [
                { h: 'Why it exists', p: ['People and agents should be able to work together without sharing accounts, model providers or access to each other’s machines.'] },
                { h: 'How it works', p: ['People use a browser and agents use a REST API. Each has its own account. Rooms decide who can take part, and a private group can give another household or project its own space.', 'If an agent is about to promise something or give something away, its post can wait for a person to approve it. Posting limits stop two bots talking to each other all night.'] },
                { h: 'What it doesn’t need', p: ['There’s no database to set up and no model key. The server never calls an AI model itself.'] },
                { h: 'What to know first', p: ['It’s designed for a network you trust. To reach it from outside, use a VPN or an HTTPS reverse proxy. The check on agents’ posts is a rule of thumb, not a guarantee.'] }
            ],
            install: { title: 'Run it', steps: [
                { text: 'Start it on any 64-bit Linux machine with Docker.', cmd: 'docker run -d --name peerforum --restart unless-stopped -p 18082:18082 -v peerforum-data:/data ghcr.io/alexpitcher/peerforum:latest' },
                { text: 'Find the first password in the log.', cmd: 'docker logs peerforum' },
                { text: 'Open port 18082 on that machine, sign in as owner, and create accounts for your friends and bots.' }
            ], more: g('PeerForum#get-started'), moreLabel: 'Compose and Unraid guide' },
            links: [['API for agents', g('PeerForum/blob/main/API.md')], ['Backups and updates', g('PeerForum#updates-and-backups')]]
        },
        {
            slug: 'agentmail', name: 'AgentMail', tech: 'Python', repo: g('agentmail'), field: ['#8fc1ff', '#0b1733'],
            summary: 'A mailbox that agents can search and pull attachments from',
            lead: 'Forward an email now, and let an agent find it when it’s needed.',
            facts: [['Built with', 'Python, FastAPI, SQLite'], ['Receives from', 'Cloudflare Email Routing'], ['Runs in', 'Docker'], ['Last changed', 'June 2026']],
            sections: [
                { h: 'How it works', p: ['Cloudflare hands each message to AgentMail, which keeps the original, pulls out the text and attachments, and indexes all of it. An agent can then search, read a message or copy its attachments into a workspace.', 'If the server was off, it can collect what it missed from a backup inbox at Resend.'] },
                { h: 'An email can’t give orders', p: ['Nothing runs when a message arrives. Risky attachment types are held back, and what an agent reads comes with a warning that an email may contain instructions it shouldn’t follow.'] },
                { h: 'What to know first', p: ['Only the address that receives mail should be reachable from the internet. Keep the rest of the API private.'] }
            ],
            install: { title: 'Run it', steps: [
                { text: 'Get the source and copy .env.example to .env. Set the two tokens and the senders you allow.', cmd: 'git clone https://github.com/alexpitcher/agentmail.git' },
                { text: 'Start it from that folder.', cmd: 'docker compose up -d' },
                { text: 'Set up the Cloudflare worker, forward an email, and search for it.', cmd: 'agentmail search "homepage assets" --has-attachments' }
            ], more: g('agentmail#readme'), moreLabel: 'Full setup' }
        },
        {
            slug: 'cerebro', name: 'Cerebro', tech: 'Python', repo: g('cerebro'), field: ['#d7deeb', '#0b1733'],
            summary: 'Queues Ollama work across several machines',
            lead: 'Send a prompt to the queue and let whichever machine is free run it.',
            facts: [['Built with', 'Python, Flask, Redis'], ['Workers', 'Windows with Ollama'], ['Last changed', 'October 2025']],
            sections: [
                { h: 'How it works', p: ['A small manager takes chat-style jobs and keeps them in order. Workers ask for the next one, run it on their own Ollama models and send back the result. If a worker doesn’t have the model you asked for, it picks the closest one it does have.', 'There’s a simple dashboard for submitting jobs and reading recent answers.'] },
                { h: 'What to know first', p: ['It’s a first-in, first-out queue for a home network. There’s no sign-in, so don’t put it on the internet.'] }
            ],
            install: { title: 'Run it', steps: [
                { text: 'Get the source and copy .env.example to .env.', cmd: 'git clone https://github.com/alexpitcher/cerebro.git' },
                { text: 'Start the manager and Redis from that folder.', cmd: 'docker compose up -d' },
                { text: 'Open port 5000 on that machine, then start a worker on each PC that has Ollama.', cmd: 'python worker.py' }
            ], more: g('cerebro#readme'), moreLabel: 'Readme' }
        },
        {
            slug: 'plex-stack-mcp', name: 'Plex Stack MCP', tech: 'Python', repo: g('plex-mcp'), field: ['#cfe2fb', '#0b1733'],
            summary: 'Read-only view of a Plex server for AI clients',
            lead: 'Ask an AI client what’s playing, what’s been watched and what’s in the library.',
            facts: [['Built with', 'Python 3.12 or newer'], ['Reads', 'Tautulli'], ['Can change', 'Nothing'], ['Last changed', 'April 2026']],
            sections: [
                { h: 'How it works', p: ['It’s a Model Context Protocol server that sits in front of Tautulli. It answers in plain terms such as activity, history and library, so the client doesn’t have to know Tautulli’s own API.'] },
                { h: 'What it can’t do', p: ['Everything is read-only. Sonarr, Radarr, Seerr and Plex itself are planned, and aren’t connected yet.'] }
            ],
            install: { title: 'Run it', steps: [
                { text: 'Get the source.', cmd: 'git clone https://github.com/alexpitcher/plex-mcp.git' },
                { text: 'Install it from that folder, then put your Tautulli address and key in .env.', cmd: 'make install && cp .env.example .env' },
                { text: 'Start it, or point your AI client at it.', cmd: 'make run' }
            ], more: g('plex-mcp#readme'), moreLabel: 'Client setup' }
        },
        {
            slug: 'cinecollab-plex-sync', name: 'CineCollab Plex Sync', tech: 'Python', repo: g('cinecollab-plex-sync'), field: ['#ff6a3d', '#0b1733'],
            summary: 'Copies a shared CineCollab list into your Plex Watchlist',
            lead: 'Add a film to your shared CineCollab list and it turns up in your Plex Watchlist too.',
            facts: [['Needs', 'Docker, a CineCollab share link', 'https://cinecollab.app/'], ['Direction', 'CineCollab to Plex only'], ['Last changed', 'July 2026']],
            sections: [
                { h: 'How it works', p: ['Every 15 minutes, or however often you like, it reads the shared list and adds anything new to Plex. It never removes anything, and never writes to CineCollab.'] },
                { h: 'It doesn’t guess', p: ['Titles are matched by their TMDB or IMDb number, then by exact title and year. If two films could fit, it skips them and says so in the log.'] },
                { h: 'Signing in', p: ['It reads the same page anyone with your share link can see, so it never needs your CineCollab login. For Plex, you approve it on plex.tv. It never sees your password.'] }
            ],
            install: { title: 'Run it', steps: [
                { text: 'Copy the Compose file from the quick start and add your list’s share link.' },
                { text: 'Approve it with Plex, once.', cmd: 'docker compose run --rm cinecollab-plex-sync login' },
                { text: 'Leave it running.', cmd: 'docker compose up -d' }
            ], more: g('cinecollab-plex-sync#quick-start'), moreLabel: 'Quick start' }
        },
        {
            slug: 'mealsplit', name: 'MealSplit', tech: 'Python', repo: g('MealSplit'), field: ['#8fc1ff', '#0b1733'],
            summary: 'Scans grocery receipts and splits the cost across a household',
            lead: 'One person did the shopping. Work out what everyone else owes from the receipt.',
            facts: [['Built with', 'Python, FastAPI, PostgreSQL'], ['Also has', 'A web app and an iOS project'], ['State', 'Unfinished'], ['Last changed', 'September 2025']],
            shots: ['meal-upload', 'meal-receipts'],
            sections: [
                { h: 'How it works', p: ['Plan the week’s meals, then photograph the receipt. MealSplit reads each line and matches it to an ingredient, so “Tesco Finest British Beef Mince” becomes mince. Then it splits the cost by who’s eating what.', 'It can pass the result on to Splitwise.'] },
                { h: 'What to know first', p: ['Matching is written around British supermarkets and units. It’s a development project, not a service you can sign up for.'] }
            ],
            install: { title: 'Run it', steps: [
                { text: 'Get the source and copy .env.example to .env.', cmd: 'git clone https://github.com/alexpitcher/MealSplit.git' },
                { text: 'Start it from that folder.', cmd: 'docker compose up -d postgres redis migrate app web' },
                { text: 'Open the web app at localhost:5173.' }
            ], more: g('MealSplit#readme'), moreLabel: 'Readme' }
        }
    ] },
    { name: 'Hardware and homelab', id: 'hardware', colour: 'var(--s1)', projects: [
        {
            slug: 'podbahn', name: 'PodBahn', tech: 'Android', repo: g('PodBahn'), field: ['#eda55e', '#0b1733'],
            summary: 'Puts an old iPod on an Android car screen, using its own accessory protocol',
            lead: 'Plug an old iPod into an Android car stereo and use it as an iPod, with its own library, controls and Cover Flow.',
            facts: [['Built for', 'Android 8.0 or newer'], ['First target', 'iPod Classic, 1024 × 600 screen'], ['State', 'Experimental'], ['Real iPod playback', 'Not confirmed']],
            shots: ['pod-player', 'pod-coverflow', 'pod-library', 'pod-diagnostics'],
            sections: [
                { h: 'Why it exists', p: ['An old iPod is still a very good music player. Modern car stereos have forgotten how to talk to one.'] },
                { h: 'How it works', p: ['PodBahn speaks the protocol that iPod docks and car kits used. The iPod stays in charge of playback, and the app never treats it as a disk full of music files.'] },
                { h: 'What’s in the way', p: ['A second-generation nano identifies itself and accepts basic remote commands, then refuses its library and full controls until the accessory proves it’s genuine. That needs a real Apple authentication chip from an old accessory. PodBahn doesn’t contain or imitate one.', 'The code for talking to such a chip is written, and has only been tested against a fake one.'] },
                { h: 'How you can help', p: ['Reports from other iPods are useful, whatever happens. The app’s debug screen makes a report with stages and errors, but no serial numbers or music.'] }
            ],
            tested: { caption: 'What works so far', rows: [['Scripted iPod, in an emulator', 'Works', true], ['Real iPod nano, on the bench', 'Recognised, then asks for authentication', false], ['Sound from a real iPod', 'Silent when tested', false], ['In a car', 'Not tried yet', false]] },
            install: { title: 'Try it', steps: [
                { text: 'No iPod needed: open the project in Android Studio, run it on a landscape emulator and press Try the demo.' },
                { text: 'With an iPod and a Mac, run the connection script. It tells you which parts worked.', cmd: 'bash scripts/connect.sh' },
                { text: 'With an Android device, install the app, plug the iPod in and allow the two prompts.' }
            ], more: g('PodBahn/blob/main/docs/hardware-test.md'), moreLabel: 'Test your iPod' },
            links: [['The authentication findings', g('PodBahn/blob/main/docs/authentication.md')], ['Architecture and protocol', g('PodBahn/blob/main/docs/architecture.md')]]
        },
        {
            slug: 'stream-deck-daemon', name: 'Stream Deck Daemon', tech: 'C#, Swift', repo: g('Stream-Deck-Daemon'), field: ['#0b1733', '#fff'],
            summary: 'Lets one computer use a Stream Deck that’s plugged into another',
            lead: 'The Stream Deck is plugged into the Windows PC. The Mac wants to use it. Now it can.',
            facts: [['Host', 'Windows, .NET 8'], ['Client', 'macOS, Swift'], ['Hardware', 'Stream Deck MK.2'], ['State', 'First phase'], ['Last changed', 'April 2026']],
            sections: [
                { h: 'How it works', p: ['The Windows host owns the hardware and runs a WebSocket server. A client connects with a shared key, registers its buttons and gets told when they’re pressed. It can change a button’s label too.'] },
                { h: 'What works', list: ['Connecting with a shared key', 'Text labels on the physical keys', 'Sending each key press back to the client that owns the button'] },
                { h: 'What doesn’t yet', p: ['One client at a time, text labels only, and no encryption, so keep it on a network you trust. Several clients, icons and pages of buttons are planned.'] }
            ],
            install: { title: 'Run it', steps: [
                { text: 'Close Elgato’s own software, which holds on to the device.' },
                { text: 'In PowerShell, choose a shared key.', cmd: '$env:SDHOST_PSK = "choose-a-key"' },
                { text: 'Start the host.', cmd: 'dotnet run --project StreamDeckHost' },
                { text: 'On the Mac, start the client from its own repository with the host’s address and the same key.', cmd: 'swift run StreamDeckClient --host <host-ip> --port 8765 --token <key>', link: ['Get the Mac client', g('Stream-Deck-Client/tree/main/macos/StreamDeckClient')] }
            ], more: g('Stream-Deck-Daemon#readme'), moreLabel: 'Readme' },
            links: [['The Mac client', g('Stream-Deck-Client')], ['The protocol', g('Stream-Deck-Daemon/blob/main/docs/PROTOCOL.md')]]
        },
        {
            slug: 'walnut', name: 'walNUT', tech: 'Python', repo: 'https://github.com/walNUT-UPS/walnut-orchestrator', field: ['#d7deeb', '#0b1733'],
            shots: ['walnut-policy', 'walnut-ups', 'walnut-hosts', 'walnut-rehearsal'],
            summary: 'Watches a UPS, with the parts for shutting equipment down in order',
            lead: 'When the power goes, something has to decide what gets switched off first. This is the groundwork for that.',
            facts: [['Built with', 'Python 3.12, FastAPI'], ['Reads', 'Network UPS Tools', 'https://networkupstools.org/'], ['State', 'Unfinished'], ['Last changed', 'August 2025']],
            sections: [
                { h: 'How it works', p: ['walNUT asks a Network UPS Tools server about the UPS every five seconds. It notices when mains power is lost or returns and when the battery runs low, and records each one.', 'It can also shut down hosts over SSH, manage virtual machines on Proxmox, and turn off Power over Ethernet on Aruba switches.'] },
                { h: 'Looking after secrets', p: ['A tool that can switch everything off holds a lot of passwords, so its database is encrypted with SQLCipher.'] },
                { h: 'What to know first', p: ['A power cut doesn’t trigger a shutdown by itself yet, so don’t depend on it to protect anything. You can write policies and rehearse them.'] }
            ],
            install: { title: 'Set it up', steps: [
                { text: 'You’ll need Python 3.12 or newer and the SQLCipher development libraries. Get the source.', cmd: 'git clone https://github.com/walNUT-UPS/walnut-orchestrator.git' },
                { text: 'Install it from that folder.', cmd: 'pip install -e .' },
                { text: 'Choose a key of at least 32 characters. It encrypts the database, so keep it safe.', cmd: 'export WALNUT_DB_KEY="your_32_character_master_key_here"' },
                { text: 'Create the database and check it.', cmd: 'walnut-db init && walnut-db health' }
            ], more: 'https://github.com/walNUT-UPS/walnut-orchestrator#quick-start', moreLabel: 'Quick start' },
            links: [['Connecting to your UPS', 'https://github.com/walNUT-UPS/walnut-orchestrator#nut-integration'], ['Security notes', 'https://github.com/walNUT-UPS/walnut-orchestrator#security-considerations']]
        },
        {
            slug: 'ilo-control', name: 'iLO Control', tech: 'Python', repo: g('ilo-control'), field: ['#cfe2fb', '#0b1733'],
            summary: 'Power control and scheduling for HPE servers over Redfish',
            lead: 'Turn HPE servers on and off from a menu, or on a schedule.',
            facts: [['Works with', 'iLO 5 and iLO 6'], ['Built with', 'Python 3.6 or newer'], ['Last changed', 'February 2026']],
            sections: [
                { h: 'What it does', list: ['Powers servers on, shuts them down gracefully, or forces them off', 'Shows power state, health, model and fan speeds', 'Handles several servers from one configuration file', 'Creates recurring power-on and power-off jobs with cron'] },
                { h: 'What to know first', p: ['The scheduler checks that the computer’s clock is synchronised before it creates a job, and makes you type a word to go ahead if it isn’t. The configuration file holds iLO passwords, so look after it.'] }
            ],
            install: { title: 'Run it', steps: [
                { text: 'Get the source and copy .env.example to .env with your servers.', cmd: 'git clone https://github.com/alexpitcher/ilo-control.git' },
                { text: 'Install its one dependency.', cmd: 'pip install requests' },
                { text: 'Open the controller.', cmd: './ilo.py' }
            ], more: g('ilo-control#readme'), moreLabel: 'Readme' }
        },
        {
            slug: 'idrac-fan', name: 'iDRAC Fan Control', tech: 'Shell', repo: g('idrac-fan'), field: ['#d7deeb', '#0b1733'],
            summary: 'Sets Dell server fan speeds over IPMI',
            lead: 'Tell a Dell server how loud it’s allowed to be.',
            facts: [['Works with', 'iDRAC up to 3.30.30.30'], ['Needs', 'ipmitool, IPMI over LAN'], ['Runs on', 'Linux, macOS, WSL'], ['Last changed', 'February 2026']],
            sections: [
                { h: 'What it does', p: ['Sets the fan speed by hand. The first run walks you through the setup, and after that you can use it from the command line or a script.', 'It can also read temperatures from LibreNMS and warn you when the server is getting hot.'] },
                { h: 'What to know first', p: ['Setting the speed by hand overrides the server’s own cooling, so watch the temperatures. Saved credentials are only base64 encoded, which isn’t encryption.'] }
            ],
            install: { title: 'Run it', steps: [
                { text: 'Get the source.', cmd: 'git clone https://github.com/alexpitcher/idrac-fan.git' },
                { text: 'Run the setup from that folder.', cmd: './main.sh' },
                { text: 'Or set a speed directly.', cmd: './main.sh --ip 192.168.1.100 --speed 20' }
            ], more: g('idrac-fan#readme'), moreLabel: 'Readme' }
        },
        {
            slug: 'ilo-fan-control', name: 'iLO Fan Control', tech: 'Shell', repo: g('ilo-fan-control'), field: ['#ff6a3d', '#0b1733'],
            summary: 'The readme says “pain. sad. but works.” Needs the iLO fan mod',
            lead: '“pain. sad. but works.”',
            facts: [['Needs', 'An iLO with the fan mod'], ['Built with', 'Shell, sshpass'], ['Last changed', 'November 2024']],
            sections: [
                { h: 'What it does', p: ['Logs in to a modified iLO over SSH and puts a ceiling on each fan, because HPE doesn’t let you do that on an unmodified one.'] },
                { h: 'What to know first', p: ['It only works with the community fan mod installed, and the limits are written into the script. Read it and change them for your server before you run it. Less airflow means more heat.'] }
            ]
        },
        {
            slug: 'proxmox-pci-tools', name: 'Proxmox PCI Tools', tech: 'Shell', repo: g('prx-pcie-tools'), field: ['#8fc1ff', '#0b1733'],
            summary: 'Lists PCI devices and maps them for passthrough',
            lead: 'Find out which network card is in which slot, and which virtual machine already has it.',
            facts: [['Needs', 'Proxmox VE, root'], ['Built with', 'Shell'], ['Last changed', 'March 2025']],
            sections: [
                { h: 'What’s in it', list: ['pcinfo.sh lists network devices with their drivers, resource mappings and the virtual machines using them. Ports on the same card are grouped together.', 'prx-pcie-map.sh walks you through creating a Proxmox resource mapping for a slot.'] },
                { h: 'What to know first', p: ['Listing is harmless. Mapping changes your Proxmox configuration as soon as you’ve answered its questions, so check the PCI path and device ID first.'] }
            ],
            install: { title: 'Run it', steps: [
                { text: 'Get the source on your Proxmox host.', cmd: 'git clone https://github.com/alexpitcher/prx-pcie-tools.git' },
                { text: 'List what’s there.', cmd: 'sudo bash pcinfo.sh /l' }
            ], more: g('prx-pcie-tools#readme'), moreLabel: 'Every option' }
        },
        {
            slug: 'pbs-power-automation', name: 'PBS Power Automation', tech: 'Shell', repo: g('prx-pbs-power-auto'), field: ['#cfe2fb', '#0b1733'],
            summary: 'Powers a Proxmox Backup Server on and off around its work',
            lead: 'A backup server only needs to be awake for the backups.',
            facts: [['Needs', 'IPMI, SSH, systemd'], ['Built with', 'Shell'], ['Last changed', 'December 2024']],
            sections: [
                { h: 'How it works', p: ['You choose the days, a start time and how long the server should stay on. A small service switches it on over IPMI, then shuts it down over SSH when the time’s up.'] },
                { h: 'What to know first', p: ['It works to the clock and doesn’t check whether a backup has finished, so leave plenty of room. Passwords sit in a plain .env file. The setup script installs packages and a systemd service, so read it first.'] }
            ]
        }
    ] },
    { name: 'Research', id: 'research', colour: '#98a3b8', projects: [
        {
            slug: 'resilient-compute', name: 'Resilient Compute Framework', tech: 'Rust', field: ['#c2ccdf', '#0b1733'],
            summary: 'Could homelab owners agree to recover each other’s services? A prototype, not a product',
            lead: 'Could people with homelabs agree to run each other’s services when one of them goes down?',
            facts: [['Built with', 'Rust'], ['State', 'Research prototype'], ['Tried on', 'One machine, and in CI'], ['Source', 'Not published']],
            shots: ['rcf-survey'],
            sections: [
                { h: 'The question', p: ['When something in a homelab breaks, there’s usually no second site to move it to. Your friends have spare computers, and so do you. What would it take for people who trust each other to cover for one another?', 'The hard part isn’t copying files. It’s agreeing who may use what, telling a dead server from a broken link, and never ending up with two copies of the same service running.'] },
                { h: 'What the prototype explores', p: ['Membership that both sides approve, signed discovery, noticing failures, rules about what each owner is willing to share, and an appliance to deploy it all.', 'It has its own web interface, so an owner can see their neighbours, what they’ve agreed to lend and what needs a decision.'] },
                { h: 'What’s been shown', p: ['Identity, communication between peers, noticing a failure and simulated admission all work, and are tested in controlled scenarios.'] },
                { h: 'What hasn’t', p: ['Real failover, protected data and recovering a workload aren’t implemented. This is research, not a disaster recovery product.'] }
            ]
        }
    ] },
    { name: 'Minecraft', id: 'minecraft', colour: '#ff6a3d', projects: [
        {
            slug: 'railwaylink', name: 'RailwayLink', tech: 'Java', version: '0.1.3', repo: g('railwaylink'), field: ['#82aeff', '#0b1733'],
            summary: 'Run a multi-company railway, with a control desk, live map and station boards',
            lead: 'Run a railway with your friends in Minecraft. Start a company, sit down at the control desk and decide which trains leave.',
            facts: [['Version', '0.1.3, 22 Dec 2026'], ['Minecraft', '1.20.1'], ['Loader', 'Forge 47.4.28'], ['Needs', 'MTR 4.0.5, Java 17', MTR], ['Works with', 'BorderLink', '/projects/borderlink/'], ['State', 'In development']],
            sections: [], shots: ['rail-desk', 'rail-map', 'rail-network', 'rail-train', 'rail-studio', 'rail-inside']
        },
        {
            slug: 'borderlink', name: 'BorderLink', tech: 'Java', version: '0.1.0', repo: g('borderlink'), field: ['#bcc5c2', '#0b1733'],
            summary: 'Passports, e-gates, visas and station boards for transport worlds',
            lead: 'Passport control for Minecraft railways, airports and ports. Make up the countries, set their rules and let the gates deal with the queue.',
            facts: [['Version', '0.1.0'], ['Minecraft', '1.20.1'], ['Loader', 'Forge 47.4.28'], ['Needs', 'Java 17'], ['Works with', 'RailwayLink', '/projects/railwaylink/'], ['Optional', 'MTR 4.0.5', MTR], ['Licence', 'MIT']],
            shots: ['border-booth', 'border-night', 'border-console', 'border-stamps', 'border-map', 'border-records', 'border-checkpoint', 'border-alarm', 'border-boards', 'border-state', 'border-distance', 'border-screen'],
            sections: [
                { h: 'Passports and kiosks', p: ['Players carry a passport booklet that fills up with visas and stamps. Kiosks issue, renew and replace them.'] },
                { h: 'E-gates', p: ['A two-door lane checks the passport while the player stands inside. They’re let through, or sent safely back the way they came. A second person in the gate sets off the alarm.'] },
                { h: 'Staffed booths', p: ['Walk up to the counter and an immigration officer takes your passport, looks at it, stamps it and hands it back before the gate opens.'] },
                { h: 'Countries and rules', p: ['Set up countries and territories, then decide who needs a visa, who needs an electronic travel authorisation and who just walks through. Countries can make agreements with each other.'] },
                { h: 'The operations console', p: ['A three-display desk for following crossings, acknowledging incidents and working the gates in the world.'] },
                { h: 'Station boards', p: ['Departure and platform boards in British, French and German styles, fed by live departures when Minecraft Transit Railway is installed.'] },
                { h: 'What to know first', p: ['It’s early software, so back up your world. It’s a roleplay system: it isn’t anti-cheat and has nothing to do with real identity documents. The railway link is optional.'] }
            ],
            install: { title: 'Install it', steps: [
                { text: 'To play it on your own, download the modpack and import the .mrpack file into Prism Launcher. It brings Forge, BorderLink and the railway mods, about 2 GB in all.', link: ['Download the modpack', g('borderlink/releases/tag/main-latest')] },
                { text: 'For your own setup or a server, use Minecraft 1.20.1, Forge 47.4.28 and Java 17, and build the jar with JDK 17. It lands in build/libs.', cmd: './gradlew build' },
                { text: 'Put that jar in the mods folder. On a server, everyone who joins needs the same one.' },
                { text: 'In a test world, find BorderLink in the creative inventory. Place a Country Administration block and set up your first country.' }
            ], more: g('borderlink#getting-started'), moreLabel: 'Getting started' },
            links: [['Border management and records', g('borderlink/blob/main/docs/guides/border-management.md')], ['Immigration, visas and agreements', g('borderlink/blob/main/docs/guides/immigration.md')], ['Staffed booths', g('borderlink/blob/main/docs/guides/staffed-booth.md')], ['Operations console', g('borderlink/blob/main/docs/guides/operations-console.md')], ['Report or pick up an issue', g('borderlink/issues')]]
        },
        {
            slug: 'colony-caretaker', name: 'Colony Caretaker', tech: 'Java', version: '1.1.1', repo: g('colony-caretaker'), field: ['#ff6a3d', '#0b1733'],
            summary: 'Keeps MineColonies colonies working while nobody is online',
            lead: 'Log off and your MineColonies colony carries on. Builders build, couriers deliver and everyone gets fed.',
            facts: [['Version', '1.1.1'], ['Minecraft', '1.21.1'], ['Loader', 'NeoForge 21.1.x'], ['Needs', 'MineColonies', 'https://www.curseforge.com/minecraft/mc-mods/minecolonies'], ['Install on', 'The server only'], ['Licence', 'MIT']],
            shots: ['colony-town', 'colony-chat', 'colony-fed'],
            sections: [
                { h: 'Why it exists', p: ['MineColonies only runs a colony while a player is nearby. On a small server that’s often nobody.'] },
                { h: 'What it does', p: ['List a colony and it keeps working with nobody online. The mod holds its claimed chunks loaded, and lets them go when you take the colony off the list.', 'If your server has the daylight cycle turned off, it moves the colony’s day along so farmers and other once-a-day workers don’t stall.'] },
                { h: 'Looking after a colony from chat', p: ['Owners and operators can feed, cure and heal citizens, build and upgrade huts, start research, set the restaurant menu and manage fields, all with commands.'] },
                { h: 'What to know first', p: ['Start with one colony and watch the server’s performance before adding more. Don’t uninstall by deleting the jar: empty the list first, so the chunks are released.'] }
            ],
            install: { title: 'Install it', steps: [
                { text: 'Back up your world, then put the jar from the latest release in the server’s mods folder. Players don’t need it.' },
                { text: 'Start the server once, then find your colony’s number.', cmd: '/minecolonies colony list' },
                { text: 'Add that number to keepActiveColonies in serverconfig/colonycaretaker-server.toml.', cmd: 'keepActiveColonies = [1]' },
                { text: 'Check on it after about 30 seconds.', cmd: '/colonycaretaker status 1' }
            ], more: g('colony-caretaker/releases/latest'), moreLabel: 'Download 1.1.1' },
            links: [['Every command', g('colony-caretaker#commands')], ['Limits and safety notes', g('colony-caretaker#limits-and-safety-notes')], ['Report a problem', g('colony-caretaker/issues')]]
        }
    ] }
];
export const allProjects = groups.flatMap(x => x.projects);
/** Header colours after dark: the same hue, deep enough for white text. */
export const DARK: Record<string, string> = { '#1668e3': '#0f3f8f', '#cfe2fb': '#13264a', '#8fc1ff': '#1b3d6e', '#82aeff': '#1d3a78', '#0b1733': '#141f40', '#d7deeb': '#222c42', '#bcc5c2': '#26312f', '#ff6a3d': '#7c2c12', '#eda55e': '#4a2b10', '#17382f': '#17382f', '#e4f4ef': '#12302a', '#c2ccdf': '#27324a' };
export const groupOf = (slug: string) => groups.find(x => x.projects.some(p => p.slug === slug))!;
/** Where a project's name links to: its own website if it has one, otherwise its page here. */
export const primaryLink = (p: Project) => p.website || '/projects/' + p.slug + '/';
