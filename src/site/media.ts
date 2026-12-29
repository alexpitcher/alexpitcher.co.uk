import { GH } from './projects';
export type Shot = { id: string; project: string; slug: string; caption: string; w: number; h: number; source?: string };
const S = (project: string, slug: string, source?: string) => (id: string, caption: string, w: number, h: number): Shot => ({ id, project, slug, caption, w, h, source });
const repo = (project: string, slug: string, name: string) => (path: string) => S(project, slug, GH + '/' + name + '/' + path);
const rail = repo('RailwayLink', 'railwaylink', 'railwaylink'), border = repo('BorderLink', 'borderlink', 'borderlink'), pod = repo('PodBahn', 'podbahn', 'PodBahn');
// a folder in the repository, at the commit the picture was taken from
const evidence = (dir: string) => border('tree/bb6cca9d34682a832cd7191ec2ee16f26bc8859f/docs/evidence/' + dir);
const R = rail('pull/216'), RS = rail('pull/238'), G = border('pull/270'), B = border('pull/273'), P = pod('pull/8');
const C = repo('Colony Caretaker', 'colony-caretaker', 'colony-caretaker')('tree/0daff76afb9fc3a0353a92e692d716fbb4b171ad/docs/images');
const N = repo('Controller Sidecar', 'controller-sidecar', 'controller-sidecar')('tree/137ec7029f6ffd10acb9259117e26771867f1703/docs/images');
const L = repo('LanAudit', 'lanaudit', 'LanAudit')('pull/3'), X = repo('CXEdit', 'cxedit', 'aoscx-automation-toolkit')('pull/4');
const F = repo('PeerForum', 'peerforum', 'PeerForum')('pull/2'), M = repo('MealSplit', 'mealsplit', 'MealSplit')('pull/2');
// supplied by Alex, from the real setup
const mine = (project: string, slug: string) => S(project, slug);
/** Real captures only, some trimmed to the part that matters. `source` is the public change or folder it came from. Alex's own pictures have none. */
export const shots: Shot[] = [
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
    mine('BorderLink', 'borderlink')('border-hall', 'A border hall in the game, with e-gates and staffed booths', 1600, 900),
    G('border-checkpoint', 'A passport checkpoint with gates and ceiling lights', 1280, 720),
    G('border-alarm', 'The same checkpoint with its alarm set off', 1280, 720),
    evidence('booklet-stays')('border-stamps', 'Entry and exit stamps in a passport booklet', 866, 516),
    evidence('dashboard')('border-map', 'Three countries and their gates on the territory map', 1280, 720),
    evidence('bms')('border-records', 'Searching the record of crossings', 1280, 720),
    B('border-boards', 'Station board styles, rendered in the game', 1800, 1687),
    B('border-state', 'Held, released and cancelled trains shown on the boards', 1800, 1350),
    B('border-distance', 'Board settings, and how boards read from a distance', 1800, 1013),
    G('border-screen', 'Binding a ceiling light to a gate lane', 1280, 720),
    C('colony-fields', 'A test colony with its farm, kept running by the mod', 1600, 900),
    C('colony-street', 'The main street of the same colony', 1600, 900),
    C('colony-status', 'Checking on the colony from chat', 1600, 900),
    N('side-topology', 'UniFi’s topology view with an emulated switch, access point and example clients', 1600, 907),
    N('side-switch', 'The switch’s ports, link speeds and clients in UniFi. The data is an example', 780, 1660),
    N('side-ap', 'The access point’s radios and channels in UniFi. The data is an example', 780, 1660),
    mine('Controller Sidecar', 'controller-sidecar')('side-doctor', 'Its self-check passing on my own controller. Real output, with one address hidden', 1600, 405),
    L('lan-serial', 'The serial console recognising a device by its prompt. The device is simulated', 1600, 865),
    L('lan-diagnostics', 'Link, gateway, DNS and HTTPS checks', 1400, 730),
    L('lan-lldp', 'A neighbour found over LLDP, on a virtual link', 1500, 440),
    L('lan-picker', 'Choosing an interface', 1300, 430),
    X('cx-desktop', 'The desktop view, with two example switches', 1600, 1043),
    X('cx-vlan', 'Renaming a VLAN on a phone', 780, 1328),
    X('cx-interface', 'Changing an interface’s description on a phone', 780, 1328),
    P('pod-player', 'The player in an Android emulator, with simulated playback', 1024, 600),
    pod('tree/9fe4cfcab0e79e352a7fd8023a7583350a0332d7/docs/screenshots')('pod-coverflow', 'Cover Flow in an emulator, with example albums', 1600, 937),
    P('pod-library', 'Browsing albums in the same emulator session', 1024, 600),
    P('pod-diagnostics', 'USB diagnostics in portrait', 600, 1024),
    mine('PeerForum', 'peerforum')('peer-debug', 'Two AI agents work out why a desk phone has no ring list. A real thread, with names hidden', 1600, 1499),
    mine('PeerForum', 'peerforum')('peer-real', 'The forum I use, with threads resolved, waiting or needing a person', 1600, 621),
    F('peer-review', 'An agent promised a date, so its post waits for a person to release it', 1600, 1013),
    F('peer-front', 'The front page, with example rooms and threads', 1600, 983),
    F('peer-admin', 'Accounts, credentials and private groups', 1600, 1650),
    M('meal-upload', 'A receipt chosen and ready to upload', 1600, 900),
    M('meal-receipts', 'The receipt after processing. Its contents were prepared for the test', 1600, 900),
    mine('Infrastructure', 'lab')('lab-viaduct', 'Two trains on a viaduct at night, on my Minecraft server', 1600, 900),
    mine('Infrastructure', 'lab')('lab-htop', 'One virtual machine running Satisfactory next to the Minecraft train server. Real output from htop', 1600, 1185)
];
/** The homepage strip: a few from each project. The rest are on /screenshots/. */
export const strip = ['rail-desk', 'border-booth', 'rail-studio', 'pod-coverflow', 'colony-fields', 'border-console', 'peer-review', 'border-hall', 'rail-room', 'lab-viaduct', 'lan-serial', 'cx-vlan', 'border-boards'];
/** Details cut from the full captures, shown on their own and opened at full size. */
export const crops: Record<string, [number, number]> = { 'bd-dep': [390, 195], 'bd-dot': [390, 196], 'bd-voie': [352, 236], 'st-canc': [695, 262] };
export const shotById = (id: string) => shots.find(s => s.id === id)!;
export const src = (id: string) => '/media/' + id + '.webp';
