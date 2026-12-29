import { GH } from './projects';
export type Shot = { id: string; project: string; slug: string; caption: string; w: number; h: number; source: string };
const rail = GH + '/railwaylink/pull/216', boards = GH + '/borderlink/pull/273', gates = GH + '/borderlink/pull/270', pod = GH + '/PodBahn/pull/8';
const S = (project: string, slug: string, source: string) => (id: string, caption: string, w: number, h: number): Shot => ({ id, project, slug, caption, w, h, source });
const R = S('RailwayLink', 'railwaylink', rail), G = S('BorderLink', 'borderlink', gates), B = S('BorderLink', 'borderlink', boards), P = S('PodBahn', 'podbahn', pod);
/** Real captures only. `source` is the public pull request each one came from. */
export const shots: Shot[] = [
    R('rail-desk', 'The three-screen control desk, seated in the game', 1600, 900),
    R('rail-map', 'Choosing a live train on the desk’s map', 1600, 900),
    R('rail-network', 'The administration screen: companies, stations, routes and depots', 1600, 900),
    R('rail-train', 'A selected train and what the operator can do with it', 1600, 900),
    G('border-checkpoint', 'A passport checkpoint with gates and ceiling lights', 1280, 720),
    G('border-alarm', 'The same checkpoint with its alarm set off', 1280, 720),
    B('border-boards', 'Station board styles, rendered in the game', 1800, 1687),
    B('border-state', 'Held, released and cancelled trains shown on the boards', 1800, 1350),
    B('border-distance', 'Board settings, and how boards read from a distance', 1800, 1013),
    G('border-screen', 'Binding a ceiling light to a gate lane', 1280, 720),
    P('pod-player', 'The player in an Android emulator, with simulated playback', 1024, 600),
    P('pod-library', 'Browsing albums in the same emulator session', 1024, 600),
    P('pod-diagnostics', 'USB diagnostics in portrait', 600, 1024)
];
/** Details cut from the full captures, shown on their own and opened at full size. */
export const crops: Record<string, [number, number]> = { 'bd-dep': [390, 195], 'bd-dot': [390, 196], 'bd-voie': [352, 236], 'st-canc': [695, 262] };
export const shotById = (id: string) => shots.find(s => s.id === id)!;
export const src = (id: string) => '/media/' + id + '.webp';
