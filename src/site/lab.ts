import { code } from './labcode';
/** The words on the Infrastructure page. Say what was built, why, how it works and what it does for the people using it, with enough detail for an engineer. No blow-by-blow accounts of what broke. Alex wants lots of examples, so don't cut any to save space. The facts come from Alex's private records, so check those before changing one. */
/** The third part is a piece of code to show under the words, from labcode.ts. */
export type Entry = [title: string, text: string, code?: keyof typeof code];
export const lead = 'My home lab: the network and servers behind three sites, built and run in my own time, from switching and Wi-Fi to backups and monitoring. It’s where I try things before trusting them, and where many of my projects started.';
/** The summary at the top. Rows with the same name as one in `layers` get its project links, and its words too if there are none here. */
export const runs: [name: string, text?: string][] = [
    ['Networking', 'A gateway routes between separate networks for servers, clients, phones and smart-home devices. An Aruba CX 6300M does the access switching, with a 10G fibre uplink and 25G links to the main server. There’s 6 GHz Wi-Fi, and SD-WAN joins the three sites. Equipment from Aruba, Juniper and UniFi is tested together here before anything depends on it.'],
    ['Compute', 'One HP Z6 G4 with 368 GB of memory runs the main site’s virtual machines and containers on Proxmox. The other sites run Proxmox too. Experiments get their own isolated machines.'],
    ['Services', 'DNS, sign-in, monitoring, storage, home automation, a phone system, build machines and game servers.'],
    ['Storage and recovery'], ['Automation'], ['Monitoring and control']
];
export const network: Entry[] = [
    ['Switching', 'The Aruba CX 6300M connects to the gateway over 10G fibre and to the main server at 25G. I checked the server’s configuration against the new switch before the swap, which caught two mistakes that would have taken it offline. The console port is the way back in if a change cuts the network off, and I’ve had to use it.'],
    ['SD-WAN between three sites', 'The sites share one routed network, and each one’s firewall decides what the others can reach. I test it by sending real traffic at a set rate and comparing what arrives. That’s how I found an old bandwidth limit holding one link back, and proved the link was carrying everything once it was gone.'],
    ['Separate networks', 'Servers, laptops, phones and smart-home devices are kept apart, with firewall rules between them.'],
    ['Mixed vendors', 'Aruba, Juniper Mist and UniFi equipment runs side by side here. Controller Sidecar, one of my projects, shows other makers’ equipment inside UniFi.'],
    ['Wi-Fi tuned by measurement', 'I tuned the 6 GHz Wi-Fi with a real phone and a local speed test. Correcting the transmit power, widening the channel and moving a HomePod off the access point took it from about 400 Mbps to 1.6 Gbps. The widest setting, 320 MHz, gave that phone nothing extra, so I didn’t keep it.'],
    ['Wi-Fi for smart speakers', 'HomePods rely on broadcast traffic that some Wi-Fi settings filter out. Some can’t handle the fastest kind of roaming either. Their network leaves the filtering off and uses a roaming method they support, so they stay connected. When I move a working network, I copy its settings first and improve them later.'],
    ['DNS I can trust', 'My DNS server checks the signatures on the answers it gets, and sends outside lookups over an encrypted connection. The encryption also gets round a problem outside my network, where large signed answers were being dropped and .org names wouldn’t load.'],
    ['Recorders for a fault that comes and goes', 'Evening video between two sites sometimes buffers. Packet captures at both ends put the loss on the internet between them, and error correction only recovers a little of it. Recorders now run all the time, so there’ll be evidence from both ends when it happens again.'],
    ['Video over a VPN', 'A tunnel carries smaller packets than an ordinary network, and phones on mobile data aren’t always told. I limit the TCP segment size so everything fits, and a media server plays properly away from home.', 'packets'],
    ['Local traffic that stays local', 'A server on a VPN can end up sending its own network’s traffic into the tunnel, which makes it unreachable. My servers have guards against that. The one on the monitoring server puts the right routes back within three seconds of a network reload, and checks them every minute. I’ve since built one version for servers and laptops, which tests the route the system really picks. It’s running on a laptop so far.', 'route'],
    ['Smart-home radio', 'Zigbee lights are controlled by a radio on the server, and a USB 3 adapter plugged in beside it can stop it working. I proved that with test messages: none got through with an unused adapter connected, and all of them did without it. A rule now keeps the adapter off.', 'usb']
];
export const hub = {
    before: ['Home broadband drops for one of three reasons: the line, the provider’s hub or my own network. I test all three at the same moment. Here’s that test on a fault I worked through with AI:'],
    head: ['What I test', 'What it checks', 'Packets lost'],
    rows: [['My own gateway', 'My network', '0%'], ['The provider’s hub, on its local address', 'The hub itself', '6.7%'], ['The internet, through the hub', 'The line and everything beyond it', '6.7%']],
    after: ['The hub and the internet stopped answering in the same seconds, while my gateway never missed a reply. A fault on the line wouldn’t stop the hub answering locally, so that pointed to the hub. Its log confirmed that it had been crashing and restarting.', 'The provider replaced it. I finished with a ten-minute test over two separate network paths, with each check tied to a known interface so the test machine could be ruled out too. Nothing was lost.']
};
export const steps: Entry[] = [
    ['Record it', 'NetBox holds what should exist: machines, addresses and how they connect. A fixed address is allocated there before anything uses it.'],
    ['Propose it', 'The change goes into Git as a pull request. An agent isn’t allowed to merge its own work.'],
    ['Check it', 'Automated checks run on machines at home, and a separate AI reviewer reads the change.'],
    ['Merge it', 'GitHub won’t merge a change into the main branch until the required check passes.'],
    ['Read it back', 'The live system is checked against what was meant to happen, and anything not tested is written down.']
];
export const changes: Entry[] = [
    ['Build machines that start clean', 'The checks run on a pool of eight virtual machines. Each takes one job, then goes back to a clean snapshot, so nothing carries over to the next. Four wait ready, so a job can start in seconds. A typical wait used to be a minute and a half.'],
    ['A way to carry on without them', 'A watcher outside my network checks that the pool is working. If it stops, the watcher raises the alarm and moves jobs to GitHub’s machines by itself, so work doesn’t wait for me to notice.'],
    ['Certificates that don’t run out', 'A server outside my network watches five certificates, including private ones that nothing else would warn me about. It sends a warning with 25 days left and another at 10.']
];
export const tools: [title: string, text: string, link?: string][] = [
    ['Merge gate', 'Decides whether a pull request has the right checks and review for the exact version being merged. If the main branch moves on underneath, it proves the change itself is the same before it keeps the approval.'],
    ['Inventory to monitoring', 'Reads NetBox every 15 minutes and makes the monitoring system match, so new equipment is watched without being added twice. It never deletes: anything retired is switched off and reported for a person to decide.'],
    ['DNS and address check', 'Compares private DNS, NetBox and public DNS in one pass and prints where they disagree. It has no way to change anything, so it’s safe to run at any time. It’s good at finding documentation that’s out of date.'],
    ['Reachability check', 'Tests the name, the route and the port separately, so a name that doesn’t resolve isn’t mistaken for a server that’s down. A refused connection counts as proof that the machine is up.'],
    ['SSH password helper', 'The usual tools type a password as soon as the prompt appears, and SSH sometimes throws it away. This one hands the password over without a terminal, so scripts sign in reliably.'],
    ['Agent workbench', 'A Linux machine with no credentials and no access to the rest of the network beyond DNS. AI agents check scripts and firewall rules on it before they’re copied anywhere, instead of trying them on live systems.'],
    ['Monitoring config checks', 'Catch mistakes that would otherwise only show up when monitoring restarts, such as a placeholder mail server left in the alert settings.'],
    ['Incident collector', 'An alert opens a GitHub issue. A temporary machine then joins the network with read-only access, gathers evidence and disappears. In a test, an AI agent with no access and no background worked out the fault from that evidence alone.'],
    ['Phone console', 'Shows what each desk phone is doing and pushes wallpapers to them. It finds the phones from the phone system, so a new one shows up without any setup.'],
    ['Private wiki', 'Built from the Git repository, so there’s one set of records to keep right. It can’t be edited directly.'],
    ['UniFi for switches that aren’t UniFi', 'shows an HPE switch at another site inside UniFi, so it can be seen beside everything else there. A private version for the core switch can make changes too. It reads each one back and undoes it if the switch didn’t do what was asked.', 'controller-sidecar']
];
export const signIn = ['Many of my services share one sign-in system, so people need one account and I have one place to manage access. It also means that sign-in has to stay up.', 'It runs at two sites, with the database copied live between them. If one goes, the other takes over by itself, and the old one rejoins as the standby. I’ve tested it in both directions, and each took about six minutes.', 'The standby waits until nobody can reach sign-in for five minutes. If the main database is still running, it waits ten, because two copies accepting changes at once would be worse than a short outage. If that ever did happen, one steps down by itself.'];
export const monitoringIntro = 'Monitoring inside the network can’t report that the network is gone, so a hosted server outside it watches too. Regular check-ins raise an alert when they stop arriving.';
export const monitoring: Entry[] = [
    ['A view from outside', 'A system that has lost its own network can still look healthy from where it’s sitting, because its checks go out over a VPN. A second machine tests it the way a person would reach it.'],
    ['One alert for a whole site', 'Separate checks cover individual services, and another covers a site going down altogether. I’ve tested the site alert, but it hasn’t been needed yet.'],
    ['Fewer false alarms', 'One missed reply doesn’t send an alert. If a device seems to have restarted, its own uptime counter shows whether it really did.'],
    ['Settings that are read back', 'After a change to the alerts, I read the settings back from the running system. A log line saying they loaded doesn’t prove that they were the new ones.'],
    ['Health checks that test the service', 'Each check only uses programs that are in the container it runs in. Otherwise a missing tool looks just like a broken service.'],
    ['Checks that keep up with growth', 'The health checks read a whole status report before they decide, however long it gets. The first version stopped as soon as it had an answer, which became unreliable as the network grew.', 'health'],
    ['Room temperature', 'Three HomePods double as temperature sensors for the smart home. Comparing them over time showed which one was being warmed by the server underneath it, so that one doesn’t count towards the room’s temperature. Neither does the one by the window.', 'temperature']
];
export const backups = {
    text: ['I built an off-site backup server for two of the sites and the file storage. Each one encrypts its backups before they leave, holds its own key and can only reach its own area. The first scheduled run from the main site covered nine machines in under five hours.', 'A backup only counts once it has been restored. I’ve brought back a container and compared its checksums, and booted a restored virtual machine with its network card removed so it couldn’t clash with the real one. For file storage, I checked that every file was there and compared a sample with the originals. The largest machines haven’t been restored yet, and not everything has an off-site copy.'],
    entries: [
        ['Checked against what’s running now', 'A restore can work perfectly and still bring back an old version of the system. I compare the backup with the live one, so a test from before the network grew doesn’t count as proof.'],
        ['The key is tested too', 'A database restored with the wrong encryption file can show a normal login page and then refuse the right password. So signing in is part of the test.']
    ] as Entry[]
};
export const recovery: Entry[] = [
    ['Security updates', 'When a serious PHP flaw was published, I stopped file storage and monitoring the same day and brought them back on fixed versions. I also searched for anything else running PHP. That turned up an old game panel missing from the inventory, which I patched and then retired.'],
    ['Power cuts', 'One site’s server comes back by itself, and so do the desk phones in other houses that connect through it. A real power cut proved it, and showed me a firewall rule that hadn’t been saved.'],
    ['Phones that find their way home', 'Home internet addresses change. Phones in other houses connect to a name that follows the address, so they keep working when it does.'],
    ['A guard for a remote server', 'If its network card locks up, a small program resets the link, so nobody has to go there and restart it. It acts only when the card reports a hang and the gateway has gone too. I haven’t been able to test it against a real hang yet.', 'card']
];
export const phones = ['Three Cisco desk phones, two 7945Gs and a 7975G, run on an open-source phone system. Two are in other houses and connect over the phone’s own built-in VPN, so they work like extensions in the same building.', 'They sign in over an encrypted connection. Cisco’s settings don’t mention that the phone works out its secure port by adding 443 to the normal one, so I had to find that out by testing. Calls themselves aren’t encrypted.', 'I also built a Skype for Business lab, and one of the phones has answered a call from it. Connecting the two meant tracing the path across sites and opening a firewall that didn’t know about the new network.'];
export const games: Entry[] = [
    ['Servers for friends', 'I host Minecraft and Satisfactory at home. When two friends had lag, I compared their connections with a test client on the same VPN, which showed the delay was on their side. The server now compresses smaller packets, so it sends them less.'],
    ['Watching the VPN', 'A check makes sure that friends can reach the server. I traced its false alarms to the route the monitoring server was taking, not the VPN itself.'],
    ['Twenty cannons', 'One of the game’s block cannons would have taken most of a day to print a 373,880-block building. I split it into 19 parts with a cannon each, and a twentieth to fill any gaps. With less delay between shots, that was about 28 times faster.']
];
