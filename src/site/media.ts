import { GH } from './projects';
export type Shot = { id: string; project: string; slug: string; caption: string; w: number; h: number; source?: string };
const S = (project: string, slug: string, source?: string) => (id: string, caption: string, w: number, h: number): Shot => ({ id, project, slug, caption, w, h, source });
const repo = (project: string, slug: string, name: string) => (path: string) => S(project, slug, GH + '/' + name + '/' + path);
const rail = repo('RailwayLink', 'railwaylink', 'railwaylink'), border = repo('BorderLink', 'borderlink', 'borderlink'), pod = repo('PodBahn', 'podbahn', 'PodBahn');
// a folder in the repository, at the commit the picture was taken from
const evidence = (dir: string) => border('tree/bb6cca9d34682a832cd7191ec2ee16f26bc8859f/docs/evidence/' + dir);
const R = rail('pull/216'), RS = rail('pull/238'), G = border('pull/270'), B = border('pull/273'), P = pod('pull/8');
const C = repo('Colony Caretaker', 'colony-caretaker', 'colony-caretaker')('pull/3');
const N = repo('Controller Sidecar', 'controller-sidecar', 'controller-sidecar')('tree/137ec7029f6ffd10acb9259117e26771867f1703/docs/images');
const L = repo('LanAudit', 'lanaudit', 'LanAudit')('pull/3'), X = repo('CXEdit', 'cxedit', 'aoscx-automation-toolkit')('pull/4');
const F = repo('PeerForum', 'peerforum', 'PeerForum')('pull/2'), M = repo('MealSplit', 'mealsplit', 'MealSplit')('pull/2');
// supplied by Alex, from the real setup
const mine = (project: string, slug: string) => S(project, slug);
/** Real captures only, some trimmed to the part that matters. `source` is the public change or folder it came from. Alex's own pictures have none. */
export const shots: Shot[] = [
    N('side-topology', 'UniFi’s topology view with an emulated switch, access point and example clients', 1600, 907),
    N('side-switch', 'The switch’s ports, link speeds and clients in UniFi. The data is an example', 780, 1660),
    N('side-ap', 'The access point’s radios and channels in UniFi. The data is an example', 780, 1660),
    mine('Controller Sidecar', 'controller-sidecar')('side-doctor', 'Its self-check passing on my own controller. Real output, with one address hidden', 1600, 405),
    mine('Controller Sidecar', 'controller-sidecar')('side-metrics', 'Its metrics with a switch and a hypervisor both connected. Real output, with one address hidden', 1600, 795),
    mine('SMB Network Security Auditor', 'smb-security-auditor')('audit-config', 'What the app understood from a sample switch configuration', 1600, 894),
    mine('SMB Network Security Auditor', 'smb-security-auditor')('audit-findings', 'The summary and the first finding for a sample switch configuration', 1600, 1322),
    mine('SMB Network Security Auditor', 'smb-security-auditor')('audit-more', 'More findings for the same sample, each with its fix', 1600, 1687),
    X('cx-desktop', 'The desktop view, with two example switches', 1600, 1043),
    X('cx-vlan', 'Renaming a VLAN on a phone', 780, 1328),
    X('cx-interface', 'Changing an interface’s description on a phone', 780, 1328),
    L('lan-serial', 'The serial console recognising a device by its prompt. The device is simulated', 1600, 865),
    L('lan-diagnostics', 'Link, gateway, DNS and HTTPS checks', 1400, 730),
    L('lan-lldp', 'A neighbour found over LLDP, on a virtual link', 1500, 440),
    L('lan-picker', 'Choosing an interface', 1300, 430),
    mine('Infrastructure', 'lab')('lab-rack', 'My home rack in 2025. I don’t have a rack at the moment', 1600, 2020),
    mine('Infrastructure', 'lab')('lab-aruba', 'Two Aruba 7005 controllers on top of a 2930F switch and a 6200F switch', 1282, 1310),
    mine('Infrastructure', 'lab')('lab-server', 'A two-processor Dell server open, with the heatsinks off. Its labels are hidden', 1242, 1808),
    mine('Infrastructure', 'lab')('lab-phone', 'A Cisco desk phone upgrading its firmware. Its address is hidden', 1512, 1440),
    mine('Infrastructure', 'lab')('lab-uni-rack', 'A lab rack at De Montfort University, with three routers, three switches and a firewall from Cisco above an HPE server', 1412, 1800),
    mine('Infrastructure', 'lab')('lab-uni-cabling', 'Cisco routers and switches at De Montfort University, with the asset labels hidden', 960, 908),
    mine('Infrastructure', 'lab')('lab-viaduct', 'Two trains on a viaduct at night, on my Minecraft server', 1600, 900),
    mine('Infrastructure', 'lab')('lab-htop', 'One virtual machine running Satisfactory next to the Minecraft train server. Real output from htop', 1600, 1185),
    mine('Infrastructure', 'lab')('lab-ci', 'My build dashboard, showing what’s waiting to merge and which machines are free. The data is an example', 1600, 1095),
    mine('Infrastructure', 'lab')('lab-phone-list', 'My phone console listing each phone and its state. The phones are examples', 1600, 1048),
    mine('Infrastructure', 'lab')('lab-phone-wallpaper', 'A picture cropped for two models of phone before it’s sent. The console is in its demo mode', 1600, 1048),
    mine('PeerForum', 'peerforum')('peer-debug', 'Two AI agents work out why a desk phone has no ring list. A real thread, with names hidden', 1600, 1499),
    mine('PeerForum', 'peerforum')('peer-switch', 'An agent asks for a read-only test on a real switch. A real thread, with names hidden', 1600, 1154),
    mine('PeerForum', 'peerforum')('peer-real', 'The forum I use, with threads resolved, waiting or needing a person', 1600, 621),
    F('peer-review', 'An agent promised a date, so its post waits for a person to release it', 1600, 1013),
    F('peer-front', 'The front page, with example rooms and threads', 1600, 983),
    F('peer-admin', 'Accounts, credentials and private groups', 1600, 1650),
    P('pod-player', 'The player in an Android emulator, with simulated playback', 1024, 600),
    pod('tree/9fe4cfcab0e79e352a7fd8023a7583350a0332d7/docs/screenshots')('pod-coverflow', 'Cover Flow in an emulator, with example albums', 1600, 937),
    P('pod-library', 'Browsing albums in the same emulator session', 1024, 600),
    P('pod-diagnostics', 'USB diagnostics in portrait', 600, 1024),
    M('meal-upload', 'A receipt chosen and ready to upload', 1600, 900),
    M('meal-receipts', 'The receipt after processing. Its contents were prepared for the test', 1600, 900),
    ...([['rcf-survey', 'One node’s view of its neighbourhood after a neighbour stops answering. All five nodes are examples on one machine', 1600, 994], ['rcf-peer', 'The page for a neighbour nobody can reach. Example nodes', 1600, 1553], ['rcf-placement', 'A request refused because it’s over one person’s limit. Example nodes', 1600, 1336], ['rcf-invite', 'An invitation, with a warning that it may not work from another network. Example nodes', 1600, 1305], ['rcf-paths', 'The path in use to each neighbour. Example nodes, all on one machine', 1600, 1235]] as [string, string, number, number][]).map(x => mine('Resilient Compute Framework', 'resilient-compute')(...x)),
    R('rail-desk', 'The three-screen control desk, seated in the game', 1600, 900),
    R('rail-map', 'Choosing a live train on the desk’s map', 1600, 900),
    R('rail-network', 'The administration screen: companies, stations, routes and depots', 1600, 900),
    R('rail-train', 'A selected train and what the operator can do with it', 1600, 900),
    RS('rail-studio', 'Choosing a train and its length in Rolling Stock Studio', 1600, 900),
    RS('rail-inside', 'Looking around inside the same train', 1600, 900),
    mine('RailwayLink', 'railwaylink')('rail-room', 'The control room in use, with departures and the live map', 1600, 900),
    mine('RailwayLink', 'railwaylink')('rail-platform', 'Control desks beside the platform, with a departures board behind', 1600, 900),
    evidence('staffed-booth')('border-booth', 'An immigration officer approves a passport at a staffed booth', 1280, 720),
    evidence('operations-console')('border-console', 'The operations console while someone tries another player’s passport', 1280, 779),
    evidence('staffed-booth')('border-night', 'A staffed booth after dark, with its gates shut', 1280, 720),
    G('border-checkpoint', 'A passport checkpoint with gates and ceiling lights', 1280, 720),
    G('border-alarm', 'The same checkpoint with its alarm set off', 1280, 720),
    mine('BorderLink', 'borderlink')('border-ci', 'A change to BorderLink where the tests pass and one of four picture runs fails', 1600, 1035),
    evidence('booklet-stays')('border-stamps', 'Entry and exit stamps in a passport booklet', 866, 516),
    evidence('dashboard')('border-map', 'Three countries and their gates on the territory map', 1280, 720),
    evidence('bms')('border-records', 'Searching the record of crossings', 1280, 720),
    B('border-boards', 'Station board styles, rendered in the game', 1800, 1687),
    B('border-state', 'Held, released and cancelled trains shown on the boards', 1800, 1350),
    B('border-distance', 'Board settings, and how boards read from a distance', 1800, 1013),
    G('border-screen', 'Binding a ceiling light to a gate lane', 1280, 720),
    C('colony-town', 'A test colony, with its buildings placed by a script', 1600, 900),
    C('colony-chat', 'Checking on the test colony from chat', 1600, 900),
    C('colony-fed', 'The mod feeding five hungry citizens. Their hunger was set for the picture', 1600, 900),
    mine('Colony Caretaker', 'colony-caretaker')('colony-log', 'The log on a real server, keeping a colony active with nobody online', 1600, 229),
    mine('walNUT', 'walnut')('walnut-policy', 'Choosing which virtual machines a policy shuts down first. The host and machines are examples, and a power cut doesn’t start a policy yet', 1600, 1061),
    mine('walNUT', 'walnut')('walnut-ups', 'A simulated UPS running on its battery', 796, 652),
    mine('walNUT', 'walnut')('walnut-hosts', 'An example Proxmox host, connected and tested', 1600, 538),
    mine('walNUT', 'walnut')('walnut-rehearsal', 'A dry run of the example policy, with storage last. Nothing is sent', 1344, 2044)
];
/** Details cut from the full captures, shown on their own and opened at full size. */
export const crops: Record<string, [number, number]> = { 'bd-dep': [390, 195], 'bd-dot': [390, 196], 'bd-voie': [352, 236], 'st-canc': [695, 262] };
export const shotById = (id: string) => shots.find(s => s.id === id)!;
export const src = (id: string) => '/media/' + id + '.webp';
