import { TAKEBACK } from './projects';
/** The words on the Infrastructure page. It is for recruiters, hiring managers and engineers who skim: say what was built and what it does, in a line or two. No incident reports. The facts come from Alex's private records, so check those before changing one. */
export type Entry = [title: string, text: string];
export type Links = [name: string, href: string][];
export const lead = 'I build and run the network and servers behind three sites, from switching and Wi-Fi to backups and monitoring. It’s where I try things before trusting them, and where many of my projects started.';
export const runs: Entry[] = [
    ['Network', 'Aruba switching with 10G and 25G links, 6 GHz Wi-Fi, and SD-WAN between the three sites.'],
    ['Servers', 'Proxmox at every site. The main server is an HP Z6 G4 with 368 GB of memory.'],
    ['Services', 'DNS, sign-in, monitoring, storage, home automation, a phone system, build machines and game servers.']
];
export const network: Entry[] = [
    ['Switching', 'An Aruba CX 6300M is the main switch, with fibre to the gateway and 25G to the server.'],
    ['Separate networks', 'Servers, laptops, phones and smart-home devices are kept apart, with firewall rules between them.'],
    ['Three sites, one network', 'SD-WAN joins the sites, and a VPN covers devices away from home.'],
    ['Wi-Fi', 'Tuning the power and channel width took a phone from about 400 Mbps to 1.6 Gbps.'],
    ['DNS', 'I run my own, with signed answers checked and outside lookups encrypted.'],
    ['Mixed vendors', 'Aruba, Juniper Mist and UniFi equipment on the same network.']
];
export const networkLinks: Links = [['Controller Sidecar', '/projects/controller-sidecar/'], ['LanAudit', '/projects/lanaudit/']];
export const faults: Entry[] = [
    ['Home broadband that kept dropping', 'It could have been the line, the provider’s hub or my own network. Testing each part at the same time showed it was the hub, and the provider replaced it.'],
    ['Websites that couldn’t be found', 'Packet captures showed that large DNS replies were being lost before they reached my network. Sending lookups over an encrypted connection got round it.'],
    ['Video that wouldn’t play over a VPN', 'The packets were too big for the tunnel. Limiting their size fixed it.'],
    ['Smart lights that stopped responding', 'An unused USB adapter in the server was disrupting the radio that controls them.']
];
export const steps: Entry[] = [
    ['Record it', 'NetBox holds what should exist and how it connects.'],
    ['Propose it', 'The change goes into Git as a pull request.'],
    ['Check it', 'Automated checks run, and a second AI reviews it.'],
    ['Merge it', 'Nothing merges until the required check passes.'],
    ['Read it back', 'The live system is compared with the plan.']
];
export const changesNote = 'The checks run on eight virtual machines at home. Each one is wiped after every job, and work moves to GitHub’s machines if mine are down.';
export const changesLinks: Links = [['CME Tools API', '/projects/cme-tools-api/'], ['Infrastructure Policy Gateway', '/projects/policy-gateway/'], ['Takeback', TAKEBACK]];
export const tools: [title: string, text: string, link?: string][] = [
    ['Merge gate', 'Blocks a change until the exact version being merged has been checked and reviewed.'],
    ['Inventory to monitoring', 'Keeps monitoring matched to NetBox, so new equipment gets watched without anyone adding it twice.'],
    ['DNS and address check', 'Compares NetBox with private and public DNS and lists where they disagree.'],
    ['Reachability check', 'Says whether the name, the route or the service is the problem when something can’t be reached.'],
    ['Incident collector', 'Turns an alert into a GitHub issue with the evidence already gathered, using temporary read-only access.'],
    ['Agent workbench', 'An isolated Linux machine where AI agents test scripts and firewall rules away from live systems.'],
    ['Monitoring config checks', 'Catches mistakes in the monitoring settings before a restart does.'],
    ['SSH password helper', 'Signs scripts in to equipment that uses passwords, more reliably than the usual tools.'],
    ['Phone console', 'Shows what each desk phone is doing and changes its wallpaper.'],
    ['Private wiki', 'Builds itself from the Git repository, so there’s only one set of documentation to maintain.'],
    ['UniFi for other vendors’ switches', 'shows an HPE switch inside UniFi. My private version can change settings too, and undoes any the switch doesn’t accept.', 'controller-sidecar']
];
export const reliability: Entry[] = [
    ['Sign-in that fails over', 'One sign-in system covers many of my services. It runs at two sites, and either can take over from the other by itself. I’ve tested it in both directions.'],
    ['Backups I’ve restored', 'Backups are encrypted at each site and sent to a separate server. I’ve restored a container, a virtual machine and individual files to prove they work.'],
    ['Monitoring from both sides', 'One system watches from inside the network. A second watches from outside, so I still hear about it when a whole site goes down.'],
    ['Security updates', 'When a serious PHP flaw was published, I took the affected services offline the same day and brought them back once they were patched.']
];
export const reliabilityLinks: Links = [['PBS Power Automation', '/projects/pbs-power-automation/'], ['walNUT', '/projects/walnut/'], ['Proxmox PCI Tools', '/projects/proxmox-pci-tools/'], ['iLO Control', '/projects/ilo-control/']];
export const phones = ['Three Cisco desk phones run on an open-source phone system. Two are in other houses and connect through the VPN built into the phone.', 'One of them has also taken a call from a Skype for Business lab I built.'];
export const games: Entry[] = [
    ['Servers for friends', 'Minecraft and Satisfactory, hosted at home.'],
    ['Building at scale', 'I got a 373,880-block building printed about 28 times faster by splitting the job across twenty of the game’s block cannons.']
];
