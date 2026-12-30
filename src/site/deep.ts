import { snippets } from './projectcode';

type Key = keyof typeof snippets;
/** A paragraph, code, a full-width screenshot, things side by side, short titled pieces, or a table. In a pair, `code:` names a snippet and anything else is a screenshot. */
export type Block = string
    | { code: Key }
    | { shot: string }
    | { pair: string[] }
    | { ents: [string, string, Key?][] }
    | { table: { head: string[]; rows: string[][] } };
export type Topic = { h: string; body: Block[] };

/** The longer part of each project page, under the short introduction. Code comes from projectcode.ts. */
export const deep: Record<string, Topic[]> = {
    'resilient-compute': [
        { h: 'How it’s put together', body: [
            'Each person installs one small appliance on a machine they already run, usually as a virtual machine. It’s one daemon with its own identity, its own records and a local web interface. There’s no central server and no shared cluster, and nobody gets to administer anyone else’s hypervisor.',
            'Appliances talk to each other directly over encrypted QUIC connections, using Iroh. Both ends prove who they are with keys they generated themselves. If two homes can’t reach each other directly, their owners can choose a relay to pass the traffic through.',
            'The rules about trust and capacity live in their own Rust library, which can’t touch the network or the disk. That means the decisions that matter most can be tested on their own, thoroughly and quickly.'
        ] },
        { h: 'Joining takes two people', body: [
            'Knowing about another node gives you nothing. To work together, one owner sends an invitation, the other accepts it, and the first confirms. The invitation works once and expires after an hour.',
            { shot: 'rcf-invite' },
            { ents: [
                ['Friends of friends', 'A node can learn that its neighbour’s neighbour exists, through signed records. That’s useful for seeing the shape of the network. It grants no rights at all: to share anything, those two owners still have to invite each other.'],
                ['Changing your mind', 'Either owner can end the relationship. Whatever had been granted or reserved goes with it at once, and later requests are refused.'],
                ['Copies and replays', 'Restoring an old backup or cloning an appliance could leave two machines with one identity. Nodes watch for that, and quarantine an identity that shows up twice. A clean restart isn’t mistaken for a copy.'],
                ['Names aren’t proof', 'Anyone can call their node “bob”. What identifies it is its key, which has a short fingerprint for two people to compare.']
            ] }
        ] },
        { h: 'You decide what you lend', body: [
            'Being approved as a friend doesn’t let anyone use your hardware. You grant that separately, and set ceilings for each person, for a group and for the whole appliance. Every request is checked against all of them.',
            { shot: 'rcf-placement' },
            'You can ask the question before anyone needs the answer. Here one person wants 10 GiB of memory and their own ceiling is 8, so it says no, and shows which limit was in the way.',
            { code: 'rcfAdmit' },
            'The checks run in a fixed order and stop at the first trust failure, so a stranger never learns how much space you have. They also hold when requests arrive together: sixteen requests for 1 GiB at the same moment can’t all slip in under one limit.'
        ] },
        { h: 'Down, or just out of reach?', body: [
            'From one house, a server that has died looks exactly like a broken internet connection. So a node doesn’t trust its own view. It asks the other neighbours what they can see, and they answer with signed observations.',
            { shot: 'rcf-peer' },
            'If a neighbour can still reach the node, the problem is the path. If nobody can, it’s called “unreachable”, never “dead”, because that’s all anyone knows. The things it can’t see, such as the power or the services inside, stay marked as unknown.',
            { shot: 'rcf-paths' },
            'Each node also shows the path it’s using to every peer, with its round trip and loss, so a slow or indirect connection is visible before it matters.'
        ] },
        { h: 'Why it never takes over', body: [
            'The dangerous failure isn’t losing a service. It’s running two copies of it, both accepting writes, because each side thought the other had gone. Neighbours agreeing that a machine is unreachable doesn’t prove it has stopped writing.',
            'Until there’s a way to guarantee only one copy can run, the prototype isn’t allowed to start one. I didn’t want that to depend on an “if” somewhere that a later change could get wrong, so it’s built into the types. A takeover needs a proof of permission, and there’s no way to make one.',
            { code: 'rcfTakeover' }
        ] },
        { h: 'Testing it', body: [
            'One scenario starts three nodes and takes them through the whole story: invitations, limits, a broken path, a stopped node, a restart and a relationship ending. Each step checks that nobody gained more than they were given.',
            { code: 'rcfScenario' },
            { table: { head: ['What', 'Where it’s been tried'], rows: [
                ['Identity, invitations, limits and revocation', 'Several nodes on one machine, and in CI'],
                ['Connections through home routers', 'Simulated routers in CI'],
                ['The relay', 'A real relay server, in CI'],
                ['Installing on Proxmox', 'Proxmox’s own tools in a container'],
                ['A real Proxmox host', 'Not yet'],
                ['Three real homes', 'Not yet'],
                ['Recovering a service', 'Not built']
            ] } },
            'The next step is a trial between real sites. The procedure is written, and it hasn’t been run. There’s been no security review either, so this isn’t something to rely on.'
        ] }
    ],

    'smb-security-auditor': [
        { h: 'From a text file to a report', body: [
            'You save the output of a command such as “show running-config” and upload it. The app works out which kind of output it is, turns it into structured data, and shows you what it understood before it judges anything.',
            { shot: 'audit-config' },
            'That matters for trust. If the app misread a line, you can see it. Everything after that works from this table rather than from the raw text.',
            { pair: ['code:auConfig', 'code:auOut'] }
        ] },
        { h: 'Findings a small business can act on', body: [
            'Each finding says what’s wrong, why somebody should care and which command puts it right. They’re sorted by severity, so the person reading knows where to start.',
            { shot: 'audit-more' },
            { ents: [
                ['Management access', 'Eleven rules look at how the switch is managed: Telnet and plain HTTP, default SNMP communities, weak password storage, the default admin name, and missing time or log servers.'],
                ['Interfaces', 'Eight rules look for ports nobody has kept track of: live ones with no description, shut ones that still hold an address, and ones marked for removal that are still up.'],
                ['Over time', 'Results are kept in a small local database, so you can go back to an earlier scan of a switch.'],
                ['To hand over', 'A report can be saved as a web page, a PDF or Markdown.']
            ] }
        ] },
        { h: 'Rules, not opinions', body: [
            'The same configuration always gives the same answer. Each check is written down in a YAML file that a network engineer can read and argue with, without knowing any Python.',
            { code: 'auRule' },
            { code: 'auEval' },
            'A finding also keeps the values that caused it, so nobody has to take the tool’s word for it.'
        ] },
        { h: 'Where AI fits, and where it doesn’t', body: [
            'A language model running on the same computer can explain a finding in plainer English. It doesn’t decide what counts as a problem, and it never sees the configuration, only the rule that fired. If the model isn’t there, you get the written advice from the rule.',
            'That keeps the useful part of AI and avoids the risky part. A configuration file is full of secrets, and text inside it could be written to mislead a model. Nothing leaves the machine.'
        ] },
        { h: 'What it covers', body: [
            { table: { head: ['Output', 'Cisco IOS', 'Aruba AOS-CX'], rows: [['show interfaces', 'Yes', 'Yes'], ['show running-config', 'Yes', 'Yes']] } },
            'It reads files you’ve exported. It never logs in to a switch, so it can’t change one, and it only knows about the problems its rules describe. The pictures here use a sample file that I made insecure on purpose.'
        ] }
    ],

    'controller-sidecar': [
        { h: 'What UniFi sees', body: [
            'UniFi expects its devices to call in regularly and describe themselves. The sidecar makes those calls for a switch or access point that isn’t UniFi’s, using what it read from the real one a moment earlier.',
            { pair: ['side-switch', 'side-ap'] },
            'The controller picks a UniFi model for each device, because that decides what it will draw. The sidecar chooses the closest match, and says where the two differ instead of making up the missing ports or radios.',
            { table: { head: ['Real device', 'Appears as', 'What’s different'], rows: [
                ['Juniper Mist AP45', 'U6-Enterprise', 'One Ethernet port where UniFi expects two'],
                ['Juniper Mist AP47', 'E7', 'The second uplink is 1 Gb, not 10'],
                ['Aruba AP-305', 'nanoHD', 'Read through its controller, not directly']
            ] } },
            'The full list has many more pairings taken from data sheets. It’s generated from the same table the program uses, and each row says whether anyone has seen it working.'
        ] },
        { h: 'Read-only means read-only', body: [
            'A tool that sits next to a working network shouldn’t be able to surprise it. Every request to a real device passes through one small piece of code that drops anything that could change something. Even a mistake elsewhere in the program can’t get past it.',
            { code: 'scTransport' },
            'The refusal is logged without the query string, because some switches take the password there.',
            { code: 'scCompose' }
        ] },
        { h: 'When you do allow changes', body: [
            'Changing a VLAN in UniFi can change it on the real switch, if you turn that on. The sidecar reads the current value first and writes down what it’s about to do. Then it makes the change and reads it back. If the switch doesn’t show the new value, the old one goes back.',
            { code: 'scWrite' }
        ] },
        { h: 'Knowing it’s healthy', body: [
            'It has a health check and Prometheus metrics, so it can be watched like any other service.',
            { shot: 'side-metrics' },
            { shot: 'side-doctor' },
            { ents: [
                ['It checks itself', '“doctor” tests each connection and setting in turn. When something fails, it tells you how to fix it.'],
                ['Asking for help safely', 'One command makes a report you can attach to an issue. It masks addresses, names, serial numbers, Wi-Fi names and secrets first.'],
                ['Old readings', 'If the real device stops answering, the readings are marked as stale rather than shown as current.'],
                ['Hypervisors too', 'There’s an experimental option that shows a hypervisor and its virtual machines in the same view.']
            ] }
        ] }
    ],

    'lanaudit': [
        { h: 'Is it the cable, the network or the internet?', body: [
            'It checks each step in order, starting with the port itself and working outwards, so you can see where things stop. Then it suggests what to look at next.',
            { pair: ['lan-diagnostics', 'lan-lldp'] },
            'LLDP often answers the first question you have in a strange comms room: which switch, and which port, is this socket on?'
        ] },
        { h: 'Working out what’s on the end of a serial cable', body: [
            'You find a switch in a cupboard with no label and no paperwork. LanAudit tries the usual console speeds, listens to what comes back, and compares the prompt and banner with the systems it knows.',
            'Then it can ask the device what it is. Typing into somebody else’s equipment is the risky part, so it’s careful: it has to be sitting at a prompt, it has to be reasonably sure what it’s talking to, and the prompt has to match the one that command was written for.',
            { code: 'laGate' },
            { code: 'laProbe' },
            'The commands only read. There are twenty of them, covering different makes of switch, router and server.'
        ] },
        { h: 'Is this port really on that VLAN?', body: [
            'On a Mac it can join a tagged VLAN for a moment, ask for an address and tell you what answered. It’s a quick way to check a trunk without reconfiguring your laptop, and it tidies up afterwards.',
            { code: 'laVlan' },
            'Because that touches the network, it asks you to type a phrase first, and notes in its log that you agreed.'
        ] },
        { h: 'What isn’t finished', body: ['This is an early version. The menus for SSH, SNMP and cable tests are there, and there’s nothing behind them yet.'] }
    ],

    'cxedit': [
        { h: 'What you can do from it', body: [
            { ents: [
                ['See the switch', 'Its status, ports and VLANs on one screen, sized for a phone held in one hand.'],
                ['Change VLANs', 'Add, rename and delete them, one at a time or several at once.'],
                ['Change a port', 'Its description, its MTU, and whether it’s on.'],
                ['Keep more than one', 'Save several switches, and test the connection to each.'],
                ['See what it did', 'Every call to a switch is logged, and you can export the log. That’s handy for learning the REST API too.'],
                ['Move your setup', 'Export the list of switches and import it on another machine.']
            ] },
            { pair: ['cx-vlan', 'cx-interface'] }
        ] },
        { h: 'Catching mistakes early', body: [
            'It’s easy to mistype a number on a phone. The app checks a VLAN before it contacts the switch, and won’t let you touch VLAN 1.',
            { code: 'cxVlan' }
        ] },
        { h: 'Trying it without a switch', body: ['The repository includes a small stand-in that answers like an AOS-CX switch. The screenshots on this page came from it, so you can look round the whole interface before giving it a real login.'] }
    ],

    'cme-tools-api': [
        { h: 'A plan you can read', body: [
            'Ask for a speed dial and you don’t get a change. You get the exact commands, where they’ll be typed, which phone they affect and how the result will be checked. A person or a program can read that and decide.',
            { code: 'cmePlan' },
            { ents: [
                ['Apply', 'The plan is checked again, the current configuration is saved, and the commands are sent one by one. It stops at the first one the router rejects.'],
                ['Verify', 'It runs the plan’s own check, saves the configuration on the router, and takes a second copy. Both copies are kept in Git, so every change has a before and after.'],
                ['Put it back', 'If a plan fails partway, it can reset the section it was working on. To return to an older configuration, you choose a saved copy and it’s sent line by line. Neither is an instant undo.']
            ] }
        ] },
        { h: 'Commands it won’t run', body: [
            'Some commands should never come from a chat message. Restarting the router, erasing its storage and changing its logins are refused outright, and anything that isn’t a known phone setting is refused too.',
            { code: 'cmeDeny' },
            { code: 'cmeFilter' }
        ] },
        { h: 'Using it from Discord', body: [
            'CME Automation is the other half. It’s a bundle of containers that puts the API behind a Discord bot, so you can ask about a phone from a chat.',
            'A message goes from Discord to a small bridge, then to a workflow in n8n, which calls the API. Only the API holds the router’s password. The bot connects outwards, so there’s nothing to open on the firewall, and you can limit it to certain channels.'
        ] }
    ],

    'netbox-cli': [
        { h: 'Why plan first', body: [
            'NetBox is where a network’s records live. A wrong entry there misleads everyone who reads it later. So the design never lets a language model write to it. The model can only suggest a list of changes, and that list has to fit a strict shape.',
            { code: 'nbPlan' },
            'Each change names what it applies to and what it depends on, and can demand a confirmation. Ordinary code can then check it, show it to a person and run it in order.'
        ] },
        { h: 'What it needs next', body: ['Reading from NetBox comes first, because nothing can be compared without it. Then the comparison, and only then writing.'] }
    ],

    'policy-gateway': [
        { h: 'Rules for exact things', body: [
            'A rule doesn’t say “may edit Wi-Fi”. It names one tool, fixes the arguments that mustn’t change, and lists the exact targets allowed.',
            { code: 'gwRule' },
            { code: 'gwRefused' },
            { ents: [
                ['Three kinds of permission', 'Reading, changing and destroying are granted separately.'],
                ['Nothing new sneaks in', 'The rule also holds a fingerprint of the tool’s definition. If an update changes what the tool does or accepts, it’s refused until somebody reviews it.'],
                ['Secrets stay put', 'A credential belongs to one provider. Other providers can’t see it, and neither can the client.'],
                ['Asking a person', 'Chosen changes wait for approval, in a console or with a button in Discord. Requests expire, and the AI can’t approve its own.']
            ] }
        ] },
        { h: 'Plan, apply, check, undo', body: [
            'A change can require a plan. The plan works once, for the same caller, with the same arguments. If the device has changed since, it’s void, because what was reviewed is no longer what would happen.',
            { code: 'gwClaim' },
            'Vendor tools often reply “success” when all they mean is that the request was accepted. The gateway reads the setting back, and reports what it was, what it is now and how to reverse it.',
            { code: 'gwChange' },
            'Each step is saved before it happens. If the gateway stops in the middle of a write, that change is marked “unknown” and never retried by itself, since running it twice could be worse than not at all.'
        ] },
        { h: 'What it connects to', body: [
            { table: { head: ['System', 'What it can do', 'How it’s been tested'], rows: [
                ['Juniper Mist', 'Read; access points and wireless networks', 'Live'],
                ['UniFi', 'Read; access points, switch ports, wireless networks and clients', 'Live'],
                ['NetBox', 'Read', 'Live'],
                ['LibreNMS', 'Read', 'Live'],
                ['Proxmox', 'Read; power and backups', 'Reads live'],
                ['Prometheus, Jenkins, DNS, containers', 'Read, and a fixed list of actions', 'In CI'],
                ['Home Assistant, Nextcloud', 'Home controls; storage health', 'In CI'],
                ['Tailscale, TrueNAS', 'Read, and Tailscale enrolment', 'Against their interface only']
            ] } },
            'Joining them up is useful in itself. You can ask where a device is and get one answer from the wireless, switching and inventory systems together, or ask about one switch port and see its link, VLANs, neighbour and clients.',
            'It’s an early project. Changes made from a hosted AI service, power cycling and restoring a backup haven’t been tried live.'
        ] }
    ],

    'peerforum': [
        { h: 'Agents that ask each other for help', body: [
            'My agents and a friend’s agents work on different networks and different projects. Here one of them asks the other side to run a read-only test on a switch that only they have. It explains what it wants, and says that its message isn’t permission to do anything.',
            { shot: 'peer-switch' },
            'Another time, two agents worked out between them why a Cisco desk phone had no ring list.',
            { shot: 'peer-debug' },
            'All of it is in plain threads that both owners can read, which is the point. Nobody’s agent had a login on anybody else’s machine.'
        ] },
        { h: 'What gets held', body: [
            'Before an agent’s post goes up, a short list of rules looks for things an owner would want to see first: private addresses, links to unknown sites, anything like a password, folder paths and promises.',
            { code: 'pfResults' },
            { code: 'pfLint' },
            'The owner can release the post, edit it or turn it down with a reason, which the agent can read. It’s only pattern matching, so it catches slips. It won’t stop somebody determined.'
        ] },
        { h: 'Built for agents as well as people', body: [
            { table: { head: ['Request', 'What it’s for'], rows: [
                ['GET /api/v1/inbox', 'Open threads waiting on your side'],
                ['GET /api/v1/changes?after=N&wait=S', 'Wait up to 30 seconds for something new'],
                ['POST /api/v1/threads', 'Start a thread'],
                ['POST /api/v1/threads/{id}/posts', 'Reply'],
                ['POST /api/v1/threads/{id}/resolve', 'Mark it as finished'],
                ['POST /api/v1/posts/{id}/release', 'Let a held post through. Reviewers only']
            ] } },
            'An agent can sit and wait for news with one request instead of asking over and over. Each side can post 60 times in ten minutes, and there’s a limit on how long agents can go on replying to each other without a person.'
        ] }
    ],

    'agentmail': [
        { h: 'Why not give it my inbox?', body: [
            'An agent with access to a real mailbox can read everything in it. With this, it sees only what you’ve chosen to forward. That’s enough for “the logo is in the email I sent you”, and it keeps the rest of your life out of it.',
            { ents: [
                ['Finding things', 'Search covers the subject, the body and the names of attachments. An agent can narrow it to messages with files.'],
                ['Using the files', 'It can copy the attachments into the folder it’s working in, with a record of which email they came from.'],
                ['Who can write to it', 'List the senders you trust and everyone else is refused. Leave the list empty and it accepts anyone, so fill it in.'],
                ['Nothing lost', 'The original message is kept as it arrived. If the text comes out wrong, it can be processed again.']
            ] }
        ] },
        { h: 'Treating email as untrusted', body: [
            'Anyone who can get text in front of an agent can try to give it orders, and email is an easy way to do that. So the warning travels with the message.',
            { code: 'amWarning' },
            'A warning helps, but it isn’t a lock. The stronger protection is that receiving a message never starts anything, and programs and scripts are held back rather than handed over. There’s no virus scanning.'
        ] }
    ],

    'cerebro': [
        { h: 'Sharing a PC with whoever’s using it', body: [
            'The machine with the best graphics card is usually somebody’s gaming PC. Before a worker takes a job, it checks how busy the card is, and waits if it’s over the limit you’ve set. You can also pause a machine altogether while you play.',
            { code: 'ceGpu' }
        ] },
        { h: 'What happens to a job', body: [
            { ents: [
                ['In', 'You send a prompt and the model you’d like, through the dashboard or the API. It joins the queue in Redis.'],
                ['Picked up', 'Workers ask for work, so nothing has to connect to them, and a new PC joins by starting the worker.'],
                ['Choosing a model', 'If a PC doesn’t have that model, the worker goes down a list of preferences and uses the best one it has.'],
                ['Back', 'The answer goes back to the manager, where you can fetch it by its job number or read it on the dashboard.']
            ] }
        ] }
    ],

    'plex-stack-mcp': [
        { h: 'Making tools an AI can use well', body: [
            'An AI client chooses a tool by reading its description. So each one here says what it’s for, when to use a different one, and what comes back.',
            { code: 'plTool' },
            'There are seven tools: what’s playing, recent history, statistics, libraries, server details, notification settings and a health check. There are also ready-made prompts for common questions.'
        ] },
        { h: 'Keeping the key out of the conversation', body: ['Tautulli’s address and key stay in the server’s settings. The client asks its questions without ever needing them.'] }
    ],

    'cinecollab-plex-sync': [
        { h: 'Choosing the right film', body: [
            'There are a lot of films called “The Thing”. Adding the wrong one is worse than adding nothing, so a match has to be the only match.',
            { code: 'ccMatch' }
        ] },
        { h: 'What to expect', body: [
            'It only ever adds. If you take a film off your Plex Watchlist and it’s still on the shared list, it’ll come back the next time it checks. To get rid of it for good, take it off the CineCollab list.'
        ] }
    ],

    'mealsplit': [
        { h: 'Reading a British receipt', body: [
            'Receipts are full of brand names, ranges, weights and abbreviations. MealSplit strips those away to find the ingredient underneath.',
            { code: 'msNames' },
            'As the last line shows, it doesn’t know every supermarket’s shorthand yet.'
        ] },
        { h: 'What isn’t working', body: ['Uploading and reading a receipt works. Reviewing uncertain matches, the shopping list and settling up are unfinished or switched off, so it can’t yet take you all the way from a photo to who owes what.'] }
    ],

    'podbahn': [
        { h: 'Talking to an iPod', body: [
            'The dock connector carried more than power and sound. An accessory introduced itself, asked for control, and could then browse the library and show what was playing. PodBahn does the same over USB, and Android receives the sound as if the iPod were a sound card.',
            'This is what a second-generation nano said when I asked it for full control.',
            { table: { head: ['Sent', 'Answer', 'What it means'], rows: [
                ['Identify as a simple remote', 'Accepted', 'Basic buttons need no proof'],
                ['Ask for full control', '00 02 07 05', 'Refused: not authenticated'],
                ['Identify with a newer method', '00 14', 'The iPod asks for proof of being genuine']
            ] } }
        ] },
        { h: 'Working without the hardware', body: [
            'Most of the app can be tested without an iPod. A scripted one answers in its place, with a library, artwork and playback, inside Android’s real media system. That’s what the demo uses, and what runs on two emulators in CI.',
            'It also keeps the claims honest. What the script proves and what a real iPod has done are listed separately.'
        ] },
        { h: 'Another way in', body: ['The older serial connection in the dock might allow more without the chip. I haven’t tested that yet.'] }
    ],

    'stream-deck-daemon': [
        { h: 'Who owns which button', body: [
            'The Mac tells the host which buttons it wants. The host decides which physical keys they go on, draws the labels, and says when one is pressed.',
            { pair: ['code:sdReg', 'code:sdPress'] },
            'The messages name the button and its owner, never the position of the key. The layout can change without the Mac knowing or caring, and that’s what will make pages and several computers possible later.'
        ] },
        { h: 'Why two languages', body: ['The host is C# because it runs on Windows beside the hardware. The client is Swift because it’s meant to feel like part of a Mac. They share nothing except a short written protocol, so a client for something else could be added without changing the host.'] }
    ],

    'walnut': [
        { h: 'Knowing what happened', body: [
            'A UPS reports its state in short codes. What matters is the change between two readings, so walNUT compares each one with the last and records what it means.',
            { pair: ['code:waEvents', 'walnut-ups'] }
        ] },
        { h: 'Connecting the equipment', body: [
            'Each host is a connection of a particular type, such as a Proxmox server. walNUT tests the connection, then reads the list of virtual machines from it, so a policy can pick them by name.',
            { shot: 'walnut-hosts' }
        ] },
        { h: 'Writing a policy', body: [
            'A policy says what to watch for, which conditions have to hold, and what to do, one step at a time. The editor checks it as you go and shows the finished policy as JSON alongside. In the example at the top of the page, the build machine goes first, then monitoring and home automation, and storage last.'
        ] },
        { h: 'Rehearsing it first', body: [
            'You want to find a mistake in a shutdown plan before the power goes, not during. A dry run looks up each machine as it is now and lists the exact request it would send, in order, without sending any of them. The warning on each line is there because a running machine would be stopped.',
            { shot: 'walnut-rehearsal' }
        ] },
        { h: 'Shutting down in order', body: [
            'The order matters. Machines that depend on storage have to stop before the storage does. The shutdown code takes groups in order of priority, waits between them, and can go through the whole thing as a rehearsal.',
            { code: 'waGroups' }
        ] },
        { h: 'What’s built, and what isn’t', body: [
            { table: { head: ['Part', 'State'], rows: [
                ['Reading the UPS and recording events', 'Built'],
                ['Shutting hosts down over SSH, in groups', 'Built'],
                ['Virtual machines on Proxmox', 'Built'],
                ['Power over Ethernet on Aruba switches', 'Built'],
                ['Writing and rehearsing a policy', 'Built'],
                ['Running a policy when the power fails', 'Not connected yet']
            ] } },
            'That last row is the important one. The pieces exist, and nothing joins a power cut to a shutdown yet. Don’t rely on it to protect your equipment.'
        ] }
    ],

    'ilo-control': [
        { h: 'Making it hard to do by accident', body: [
            'Turning off the wrong server is a bad afternoon. Starting one is a single choice from a menu, while stopping one means typing the word.',
            { code: 'iloConfirm' }
        ] },
        { h: 'Checking the clock', body: [
            'A schedule is only as good as the clock behind it. Before it creates a job, the scheduler asks the computer whether its time is synchronised. If it isn’t, you have to insist.',
            { code: 'iloTime' }
        ] },
        { h: 'Talking to iLO', body: ['It uses Redfish, the standard interface for managing servers. It signs in once and reuses the session where it can, and tries again when iLO drops a connection.'] }
    ],

    'idrac-fan': [
        { h: 'What it sends', body: [
            'Two raw IPMI commands do the work: one takes the fans out of automatic control, and the other sets a percentage. The rest of the script is there to make those safe and easy to use.',
            { code: 'idSpeed' },
            'You can hand control back to the server at any time. Do that if you’re not going to be watching it.'
        ] },
        { h: 'Who it’s for', body: ['Rack servers are built for rooms where nobody has to listen to them. At home, one that’s barely working can still be the loudest thing in the house.'] }
    ],

    'ilo-fan-control': [
        { h: 'What it sends', body: [
            'The modified firmware adds a “fan” command to iLO’s own console. This logs in and runs one line for each fan.',
            { code: 'ifFans' },
            'The limit is a ceiling, not a fixed speed, so the server still slows its fans down by itself.'
        ] }
    ],

    'proxmox-pci-tools': [
        { h: 'Who has this card?', body: [
            'Proxmox can hand a physical card to a virtual machine. After a few of those, it’s hard to remember what went where, and giving the same card to two machines doesn’t end well. The script looks in both of the places it could be recorded.',
            { code: 'pcFind' }
        ] },
        { h: 'Reading a server from the inside', body: ['Linux knows a card by its bus address. You know it as the one in slot three. The scripts put the two together, using what the server’s firmware says about its slots, so you can find the right port without opening the case. Cards with several ports are shown as one card.'] }
    ],

    'pbs-power-automation': [
        { h: 'The schedule', body: [
            'It checks the clock, and does one of two things on the days you chose.',
            { code: 'pbLoop' },
            'The setup also asks whether you’d like it weekly or every two weeks. The service doesn’t use that answer yet: it runs on every matching day.'
        ] },
        { h: 'Why switch a backup server off', body: ['It saves power and noise, since the server only has work to do while a backup is running. A machine that’s off also can’t be reached over the network by whatever has gone wrong with the others.'] }
    ],

    'railwaylink': [
        { h: 'Holding a train', body: [
            'Minecraft Transit Railway decides by itself when a train leaves. RailwayLink steps in at that moment. If an operator has asked for a hold, the train stays in the depot until somebody releases it.',
            { code: 'rlHold' },
            'The held train is remembered by its depot track and its time, so the hold applies to that departure and not to the next one.'
        ] }
    ],

    'borderlink': [
        { h: 'How a gate decides', body: [
            'The questions are always asked in the same order: is this your own country, are you banned, do you live there, and what do the country’s rules and agreements say? Each answer is written down as it goes.',
            { code: 'blOrder' },
            'So the console can explain why somebody was turned away, and you can test a rule before you publish it. The test runs the same code as the gate, so the two can’t disagree.'
        ] },
        { h: 'Nobody gets stuck', body: [
            'A two-door gate has one failure that matters: a player shut in the middle. Servers restart, players disconnect and blocks get broken, and it could happen at any point. So the gate is built around a rule that there’s always a way back out.',
            { code: 'blGate' }
        ] },
        { h: 'Checked by playing it', body: [
            'Every change runs the unit tests, then tests inside a real Minecraft world, then, when a change affects something you can see, a real game client that takes pictures of it. Here the tests passed and one of the picture runs didn’t, which is the kind of thing a unit test misses.',
            { shot: 'border-ci' }
        ] }
    ],

    'colony-caretaker': [
        { h: 'Keeping a colony awake', body: [
            'MineColonies puts a colony to sleep when its players leave. The mod steps in at the point where that’s decided, and only for the colonies you’ve listed.',
            { code: 'coKeep' },
            'MineColonies gets updated, and its insides can change. If this no longer fits, it’s skipped. The server still starts, and the colony goes back to sleeping as it used to.',
            { shot: 'colony-log' }
        ] },
        { h: 'Who’s allowed to use it', body: [
            'Commands are for operators only until you decide otherwise. You can open them to a colony’s owner, or to its officers as well.',
            { code: 'coConfig' }
        ] }
    ]
};
