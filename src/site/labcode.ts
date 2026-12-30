/** Code on the Infrastructure page, from Alex's private repository. Keep it word for word, with … where lines are left out. If something has to be hidden, say so in `changed`. No addresses, hostnames, account names or secrets. */
export type Snippet = { caption: string; changed?: string; code: string };
const c = String.raw;
export const code = {
    packets: { caption: 'The nftables rules that limit the segment size, one for each direction.', changed: 'I’ve changed the interface names.', code: c`iifname "lan" oifname "vpn" tcp flags syn / syn,rst counter tcp option maxseg size set rt mtu
iifname "vpn" oifname "lan" tcp flags syn / syn,rst tcp option maxseg size > 1240 counter tcp option maxseg size set 1240` },
    route: { caption: 'Part of the guard’s check. It asks the system which route it would really use, then compares that with the one it should.', changed: 'I’ve changed the interface name.', code: c`verify_route() {
  …
  if [[ $dev == vpn0 ]]; then echo "$p: selected route uses vpn0 [$actual]"; return 1; fi
  …
  if [[ $dev != "$rdev" || $via != "$rvia" ]]; then
    echo "$p: selected route [$actual] differs from the main-table route [$ref]"; return 1
  fi` },
    usb: { caption: 'The udev rule. It runs whenever that adapter appears, including after a restart.', code: c`ACTION=="add", SUBSYSTEM=="usb", ENV{DEVTYPE}=="usb_device", ATTR{idVendor}=="0e8d", ATTR{idProduct}=="7961", RUN+="/usr/local/sbin/usb-rf-quiet %k"` },
    fallback: { caption: 'The watcher moving jobs to GitHub’s machines. It needs a long queue and an unhealthy pool, not just one of them.', code: c`if automation and oldest >= FAILBACK_AFTER and unhealthy:
    …
    run_ids = sorted({item["run_id"] for item in queue["starved"]})[:MAX_RERUNS]
    actions.append(("set_selector", HOSTED_LABEL))
    actions.append(("cancel_runs", run_ids))` },
    certificate: { caption: 'The early certificate warning. 600 hours is 25 days.', changed: 'I’ve changed the name and address.', code: c`- name: example-warn
  group: certificates
  url: "https://service.example.com/healthz"
  interval: 1h
  …
  conditions:
    - "[CONNECTED] == true"
    - "[CERTIFICATE_EXPIRATION] > 600h"` },
    gate: { caption: 'Merge gate: it works out what the merged file should be, then compares that with the real one. Any difference means the approval isn’t kept.', code: c`expected = merge3.merge_bytes(origin_blob, ours_blob, theirs_blob)
if expected is None:
    return False
actual_sha = (result_item or other).get("sha")
if merge3.git_blob_sha(expected) != actual_sha:
    return False` },
    retire: { caption: 'Inventory to monitoring: what happens to equipment that’s been retired.', code: c`def quarantine(self, marker: str, existing: dict) -> str:
    """Never delete. Disable polling and report for human review."""
    ident = existing.get("device_id") or existing.get("hostname")
    if str(existing.get("disabled", "0")) in {"1", "True", "true"}:
        return "already-quarantined"
    if not self.apply:
        return "would-quarantine"
    self._patch(ident, {"disabled": "1"}, what=f"quarantine {marker}")
    return "quarantined"` },
    reach: { caption: 'Reachability check: real output for a machine that’s up with nothing listening, and for a name that doesn’t exist.', code: c`$ reachability.py check localhost --port 9
name: resolved
route: present
tcp: refused — host answered; no service listening on this port
classification: TCP service unavailable

$ reachability.py check nas.example.com --port 443
name: unresolved — Name or service not known; …
route: not tested
tcp: not tested
classification: name unresolved` },
    config: { caption: 'Monitoring config checks: real output from an example file with two mistakes put in on purpose.', code: c`check-gatus-targets: FAIL
  - example.yaml:example-web: '[CONNECTED] = true' has no comparator; expected one of '==', '!=', '<=', '>=', '>', '<'
  - example.yaml:example-web: '[CERTIFICATE_EXPIRY] > 600h' uses unknown placeholder [CERTIFICATE_EXPIRY]
  …` },
    password: { caption: 'SSH password helper: SSH asks a helper program for the password, so there’s no prompt to type into.', code: c`env.update({ENV_VAR: password, "SSH_ASKPASS": str(ASKPASS), "SSH_ASKPASS_REQUIRE": "force",
            "DISPLAY": env.get("DISPLAY", ":0")})` },
    incident: { caption: 'Incident collector: it groups alerts by labels that don’t change, so a repeat of the same fault can be matched to the first.', code: c`STABLE_LABELS = ("alertname", "component", "site", "failure_domain", "class")

def correlation_key(labels):
    """Stable fingerprint. Volatile labels must never participate."""
    parts = [
        f"{name}={labels[name]}"
        for name in STABLE_LABELS
        if labels.get(name)
    ]` },
    failover: { caption: 'Part of the standby’s decision. It has several reasons to wait before it’s allowed to take over.', code: c`if peer_primary:
    st.pop("outage_since", None)
    return "none", st, "peer primary reachable; replication will resume"
…
last = st.get("last_streaming")
if last is None or now - last > MAX_STANDBY_STALENESS_S:
    return "alert", st, "outage seen but this standby has not streamed recently; refusing"
since = st.setdefault("outage_since", now)
waited = now - since
if waited < cfg["promote_after_s"]:
    return "none", st, f"outage observed for {int(waited)}s of {cfg['promote_after_s']}s"
st.pop("outage_since", None)
return "promote", st, f"no connector anywhere and no replication for {int(waited)}s"` },
    health: { caption: 'The VPN health check. It reads the whole report first, then looks for the answer.', changed: 'I’ve changed the program’s name.', code: c`status="$(vpn status --json 2>/dev/null)" || return 1
[[ "${"$"}{status}" =~ \"BackendState\":\ *\"Running\" ]]` },
    temperature: { caption: 'The Home Assistant template for the room’s temperature. It averages the two sensors I trust, or uses one if the other is missing.', changed: 'I’ve changed the sensor names.', code: c`{%- set trusted = ["sensor.homepod_temperature", "sensor.zigbee_temperature"] -%}
{%- set ns = namespace(v=[]) -%}
{%- for e in trusted -%}
{%- if has_value(e) -%}{%- set ns.v = ns.v + [states(e) | float] -%}{%- endif -%}
{%- endfor -%}
{%- set n = ns.v | count -%}
{{ ((ns.v | sum) / n) | round(2) if n > 0 else None }}` },
    card: { caption: 'Part of the guard. If the gateway still answers, it leaves the card alone.', code: c`if not repeated_hangs(config["pci"], since):
    return
if reachable(gateway):
    ARMED.write_text(str(time.monotonic()))
    print("repeated hangs but gateway reachable; no reset")
    return
…
if not reserve_attempt():
    print("hangs and gateway loss; cooldown active")
    return` }
} satisfies Record<string, Snippet>;
