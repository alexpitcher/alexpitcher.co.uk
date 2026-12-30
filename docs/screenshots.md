# Where the screenshots came from

`public/media` holds WebP copies of public repository and CI evidence. The site links each one to its source (`src/site/media.ts`). Never add a mock-up, an unredacted infrastructure screenshot, or employer or customer material.

- RailwayLink PR 216, Actions run 50694068735, artifact 17393712646: seated console, live train map, network overview, selected train.
- BorderLink PR 273, commit-pinned screenshots in docs/evidence/station-board-blocks: contact sheet, held/released/cancelled, placement settings.
- BorderLink PR 270, Actions run 51030664532, artifact 17534844132: idle and alarm checkpoint, device binding screen.
- PodBahn PR 8, Actions run 51844556561, artifact 17870474288: emulator player, library and diagnostics.

- RailwayLink PR 238: Rolling Stock Studio, outside and inside.
- BorderLink at commit bb6cca9, docs/evidence: staffed booth by day and night, operations console, passport stamps, territory map, crossing records.
- PodBahn at commit 9fe4cfc, docs/screenshots: Cover Flow.
- Colony Caretaker #3: version 1.1.1 with a test colony whose buildings were placed by a script. The hunger in `colony-fed` was set for the picture.
- Controller Sidecar at commit 137ec70, docs/images: a real UniFi controller with example devices.
- LanAudit PR 3, CXEdit PR 4, PeerForum PR 2, MealSplit PR 2: captured in CI with example data.

- `side-doctor`, `lab-viaduct`, `lab-htop`, `rail-room`, `rail-platform`, `peer-debug`, `peer-real`: supplied by Alex, checked and redacted on 2026-12-29 before use. The two text ones are real captured output drawn in a terminal font.

- `lab-rack`, `lab-aruba`, `lab-server`, `lab-phone`, `lab-uni-rack`, `lab-uni-cabling`: photographs supplied by Alex on 2026-12-30. Metadata removed. Serials, barcodes, asset labels and the phone's address are painted over with solid colour, not blurred, and the laptops above `lab-uni-cabling` are cropped out. `lab-rack` is Alex's home rack in 2025, which is gone. The `lab-uni-*` ones are De Montfort University's, not part of the home setup.

- `lab-ci`, `lab-phone-list`, `lab-phone-wallpaper`: captured in a cloud container on 2026-12-30 from the private infrastructure repository's own code. The phone console ran in its demo mode, which makes up the phones; the wallpaper is `lab-viaduct`. The dashboard page was rendered by its own templates from made-up example data. All three are cropped to leave out the product name, and `lab-ci` also leaves out a banner that only appeared because the example data had no health record.

- `rcf-*`: captured in a cloud container on 2026-12-30 from the private RCF repository's own build. Five example nodes ran on one machine, and one was stopped for `rcf-survey` and `rcf-peer`. `rcf-invite` and `rcf-paths` come from an earlier run with four. The side menu is cropped out of all but `rcf-survey`.
- `audit-*`: captured in a cloud container on 2026-12-30 from the private auditor repository, using its own sample file `aruba_aoscx_run_insecure.txt`.
- `walnut-*`: captured in a cloud container on 2026-12-30 by running the public walNUT repository at commit `0669fac`. The UPS was simulated by Network UPS Tools’ own test driver, and a small stand-in answered as the Proxmox server, with made-up machines. Its Events screen and some of its overview cards show fixed sample data, so they aren’t used.
- `side-metrics`, `peer-switch`, `border-ci`, `colony-log`: supplied by Alex, checked and redacted on 2026-12-29 before use. `side-metrics` and `colony-log` are real captured output drawn in a terminal font.

Some are trimmed to the part that matters: `border-stamps`, `side-*`, `lan-*`, `cx-desktop` `peer-*` and `border-ci`.

`<name>-sm.webp` is an 800 pixel copy for small screens. `bd-*` and `st-*` are details cut from the BorderLink board pictures.

The homepage opens with sleeves made from these pictures: which ones, and where they sit, is in `src/site/coverflow.tsx`. `public/images/share.jpg`, shown when a page is shared, is a 1200 by 630 capture of the same sleeves.
