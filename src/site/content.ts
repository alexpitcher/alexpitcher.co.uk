import { GH, Step, TAKEBACK } from './projects';
import type { Block } from './deep';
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

export type Post = { slug: string; title: string; topic: string; date: string; dateText: string; summary: string; field: [string, string]; sections: [string, Block[]][]; related: [string, string] };
/** Newest first. Each post becomes /blog/<slug>/. A section is a heading and what goes under it: the same pieces as the topics in deep.ts. */
export const posts: Post[] = [
    {
        slug: 'cross-vendor-control', title: 'A common view, not a common firmware', topic: 'Networking', date: '2026-12-29', dateText: '29 December 2026', field: ['#1668e3', '#fff'],
        summary: 'A management controller doesn’t need to sit in the path of your traffic. Why Controller Sidecar reads each vendor’s own API and leaves the hardware alone.',
        sections: [
            ['One screen, several vendors', [
                'If you run equipment from more than one maker, you usually end up with a management screen for each. The tempting fix is to make everything run the same software. That means replacing firmware that works, and losing the features you bought the equipment for.',
                'There’s a smaller answer. The switch carries on being a switch, with its own firmware making its own forwarding decisions. Something beside it reads what it’s doing and describes that to the controller you already use. If that something stops, you lose a view. The network carries on.',
                'That’s what Controller Sidecar does. It reads an Aruba CX switch or a Juniper Mist access point through the maker’s own API, and presents it to UniFi as a device it knows how to show.'
            ]],
            ['The translation is the hard part', [
                'UniFi only draws equipment it recognises, so every real device has to appear as a UniFi model. None of them match exactly.',
                { table: { head: ['Real device', 'Appears as', 'What’s different'], rows: [['Juniper Mist AP45', 'U6-Enterprise', 'One Ethernet port where UniFi expects two'], ['Juniper Mist AP47', 'E7', 'The second uplink is 1 Gb, not 10']] } },
                'It would be easy to fill the gaps with something plausible. But an engineer looking at that screen will make decisions from it, and an invented port is worse than a missing one. So the sidecar picks the closest model and says where the two differ.'
            ]],
            ['Reading comes first', [
                'Reading is the safe half, so it’s the default. That isn’t left to every part of the program behaving well. All requests to a real device go through one small piece of code, and by default it only lets reads out.',
                { code: 'scTransport' }
            ]],
            ['Writing has to earn its place', [
                'Changes from UniFi can be turned on. Each one follows the same steps: read the current value, record what’s about to happen, make the change, then read it back. If the device doesn’t show the new value, the old one is restored.',
                'Reading it back matters because an API that answers “success” may only mean that it accepted the request. Some things stay out of bounds altogether, including the uplink and the management path, because a mistake there also removes your way of fixing it.'
            ]],
            ['What a test proves', [
                'It has run against a real Aruba CX 6300M and real Mist access points. The Juniper EX reader has only met a virtual switch, and a few others are written but haven’t been checked against hardware at all. The project lists each one separately, because working on one model and one version doesn’t prove the next.'
            ]]
        ], related: ['Controller Sidecar', '/projects/controller-sidecar/']
    },
    {
        slug: 'human-operability', title: 'Can someone else operate the system?', topic: 'Engineering practice', date: '2026-12-29', dateText: '29 December 2026', field: ['#17382f', '#fbf6ea'],
        summary: 'Could a competent person make a routine change, find a failed deployment and restore service without the AI that built it?',
        sections: [
            ['The question to ask', [
                'AI agents can build a working system quickly. That’s useful, and I use them. The risk comes later, when the only thing that knows how the system works is a conversation nobody can go back to.',
                'So the question isn’t whether AI helped. It’s whether a person who knows the subject could take over with what’s written down. This was a problem before AI too, whenever the one person who understood something left. AI makes it easier to get there without noticing.'
            ]],
            ['Try one job', [
                'Reading the documentation won’t tell you, because you’ll fill in the gaps from memory. Doing the job will. Pick something that matters, make a copy you can afford to break, and follow only what’s written.',
                'I tried this on PeerForum, my self-hosted forum. An agent was given the README and asked to get last night’s posts back. The README said that a backup could be restored, but gave no commands. The obvious way was to unpack the backup over the existing files. After a crash, that finished without an error and left the old posts in place, because a leftover database file was applied on top.',
                'The README now has the commands, including a check that the backup can be read before anything is deleted.',
                { code: 'pfRestore' }
            ]],
            ['What to write down', [
                { ents: [
                    ['Where to start', 'What runs, where it runs and how to reach it, including when the usual way in is down.'],
                    ['The exact commands', 'Something that can be copied and run, with what it changes and what it deletes.'],
                    ['How to tell it worked', 'A check on the result itself. No error message isn’t the same as success.'],
                    ['How to go back', 'What to do if it stops halfway, and what’s safe to run twice.']
                ] },
                'It’s a short list on purpose. A page that covers one job and has been tested is worth more than a long manual nobody has followed.'
            ]],
            ['Keeping it true', [
                'Instructions go out of date without anybody noticing, so the test needs repeating when the system changes. An agent can help with that: it can follow the steps on a copy and report where it got stuck.',
                'A person still needs to try it. The PeerForum test was run by an agent, which shows that the instructions are complete enough to follow. It doesn’t show that they’re clear to somebody tired, at night, with the forum down.',
                'Takeback is my attempt to turn this into something anyone can use: a guide, a worksheet and instructions for an agent.'
            ]]
        ], related: ['Takeback', TAKEBACK]
    },
    {
        slug: 'cooperative-recovery', title: 'Membership is not permission to recover', topic: 'Distributed systems', date: '2026-12-29', dateText: '29 December 2026', field: ['#c2ccdf', '#0b1733'],
        summary: 'Finding a peer doesn’t mean it has agreed to run your services. A missing heartbeat isn’t authority to start a second copy.',
        sections: [
            ['Friends with spare servers', [
                'Suppose a few people with servers at home agree to cover for each other. If one house loses power, another runs its services until it’s back. Inside a company this is easier, because one team owns every machine. Here nobody does, and that changes the design.'
            ]],
            ['Being known isn’t being trusted', [
                'Many clusters treat joining as the big step: once a machine is a member, it can be given work. Between separate owners, there are several smaller steps. I might know that your server exists without having agreed to anything. I might have agreed to work with you without lending you any memory. And if I’ve lent you some, it has a limit.',
                'In the Resilient Compute Framework, my prototype for this, those are separate decisions, checked in that order. Somebody who isn’t trusted is refused before the answer can reveal how much capacity there is.',
                { code: 'rcfAdmit' }
            ]],
            ['Silence has more than one meaning', [
                'A server that stops answering may have lost power. Or its broadband may be down, or yours might be. From one house, those look the same.',
                'Asking other people’s servers helps. If one of them can still reach it, the problem is the path. If none of them can, you know more than you did, but you still don’t know that it has stopped. It could be running happily behind a dead router, still saving data.'
            ]],
            ['Two copies are worse than none', [
                'If a second copy starts while the first is still running, both accept changes, and afterwards there are two histories to reconcile. For most home services, being down for an evening is much less trouble.',
                'I made the same choice for the sign-in system on my own infrastructure. The standby waits five minutes before taking over, and ten if the main database is still running. That’s possible because I control both ends. Between separate owners, there has to be some other way to guarantee that the first copy has stopped.',
                'The prototype doesn’t have one yet, so it isn’t able to take over at all. The code asks for a proof that can’t currently be made.',
                { code: 'rcfTakeover' }
            ]],
            ['Where the research stands', [
                'Identity, invitations, limits and noticing failures work, on one machine and in automated tests. Recovering a real service isn’t built, and it hasn’t been tried between real homes. Being exact about that makes it clear what the next experiment has to show.'
            ]]
        ], related: ['Resilient Compute Framework', '/projects/resilient-compute/']
    }
];

export const layers: { name: string; detail: string; projects: [string, string][] }[] = [
    { name: 'Networking', detail: 'Aruba switching, 6 GHz Wi-Fi and SD-WAN between three sites, with separate networks for servers, phones and smart-home devices. Equipment from Aruba, Juniper and UniFi is tested together here before anything depends on it.', projects: [['Controller Sidecar', '/projects/controller-sidecar/'], ['LanAudit', '/projects/lanaudit/']] },
    { name: 'Compute', detail: 'Virtual machines and containers on Proxmox, for everything from DNS and sign-in to build machines and game servers. Experiments get their own isolated machines.', projects: [['Proxmox PCI Tools', '/projects/proxmox-pci-tools/'], ['iLO Control', '/projects/ilo-control/']] },
    { name: 'Storage and recovery', detail: 'Two of the sites encrypt their backups and send them to a separate server. I test them by restoring from them, not just by checking that the job finished.', projects: [['PBS Power Automation', '/projects/pbs-power-automation/'], ['walNUT', '/projects/walnut/']] },
    { name: 'Automation', detail: 'Changes are kept in version control, and are normally checked automatically before they go live. AI agents do some of the work, and a separate AI reviews it.', projects: [['CME Tools API', '/projects/cme-tools-api/']] },
    { name: 'Monitoring and control', detail: 'Health checks from inside and outside the network, matched to an inventory of what should be there. Anything automated gets narrow, audited access.', projects: [['Infrastructure Policy Gateway', '/projects/policy-gateway/'], ['Takeback', TAKEBACK]] }
];

const D = GH + '/railwaylink/blob/main/docs/';
export const rail = {
    features: [["Companies and staff", "Set up railway companies with administrators and dispatchers. Each one owns its depots, routes and stations, and nobody else can edit them."], ["Live service control", "Hold, release, cancel or reinstate real departures. Withdraw a running train, clear or deploy a depot, or change how long trains wait at a station."], ["The control desk", "Three screens you sit at in the world: departures, a live map, and controls for whatever you’ve selected."], ["Boards and announcements", "Station boards show the railway’s own arrival predictions. Players nearby hear about confirmed holds, cancellations and late departures."], ["Rolling Stock Studio", "A full-screen 3D showroom for every installed train, inside and out. Open it from the siding you’re editing, choose the number of cars and save."], ["Interchanges", "Walking links between stations, and the onward connections they allow."]] as [string, string][],
    decisions: [["One railway, one simulation", "Minecraft Transit Railway keeps charge of movement, signalling, timetables and doors. RailwayLink asks it to act, then reads back what happened. It never runs a second simulation alongside.", "architecture.md", "Architecture"], ["A hold belongs to one departure", "The departure list repeats every game day, and a new timetable can put a different train in the same slot. So each hold or cancellation is pinned to the departure it was made for. If that departure changes, the control is dropped and logged.", "operations.md", "Operations"], ["Nobody owns the track", "Track ownership was built, then removed in December 2026. Every service has to cross shared rails to reach a station, so companies own stations, depots and routes instead.", "track-authority.md", "Track authority"], ["Boards don’t guess", "A held train has no honest departure time. Its prediction comes off the board, which says that trains are held until service is restored.", "operations.md", "Operations"]].map(([title, text, file, label]) => ({ title, text, href: D + file, label })),
    roles: ["Server admin", "Company admin", "Dispatcher", "Everyone else"],
    permissions: [["Hold, cancel or withdraw your own trains", ["Yes", "Yes", "Yes", "No"]], ["Hold another company’s train at your station", ["Yes", "By agreement", "By agreement", "No"]], ["Grant agreements and link interchanges", ["Any company", "Own company", "No", "No"]], ["Add or remove staff", ["Any company", "Own company", "No", "No"]], ["Create or delete companies", ["Yes", "No", "No", "No"]]] as [string, string[]][],
    steps: [{"text": "Set up Minecraft 1.20.1 with Forge 47.4.28 and Java 17, then add Minecraft Transit Railway 4.0.5."}, {"text": "Download the jar and put it in your mods folder.", "link": ["Download 0.1.3", GH + "/railwaylink/releases/tag/v0.1.3"]}, {"text": "In the game, take a Railway Administration block, place it and right-click.", "cmd": "/give @s railwaylink:railway_admin"}, {"text": "Create a company, add its staff, then assign its depots and stations.", "cmd": "/railwaylink operator create"}] as Step[],
    docs: [["Rolling Stock Studio", "rolling-stock-studio.md"], ["Roles and permissions", "permissions.md"], ["Station boards", "station-board.md"], ["Interchanges", "interchanges.md"]].map(([t, f]) => [t, D + f]) as [string, string][]
};
