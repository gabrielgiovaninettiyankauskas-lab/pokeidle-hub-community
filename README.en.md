# PokeIdle Hub Community

A free Windows 10 and 11 companion for up to four PokeIdle accounts. Track XP and gold per hour for each session, compare hunts and match sales with their purchase costs to see the return.

**[Download 1.1.3 for 64-bit Windows](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.1.3/PokeIdle_Hub_Community_1.1.3.zip)** · [Release notes](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/tag/v1.1.3) · [English website](https://gabrielgiovaninettiyankauskas-lab.github.io/pokeidle-hub-community/en/) · [Português brasileiro](README.md)

[![The game and per-account farm monitor](imagens/farm.webp)](screenshots/hub-em-uso.png)

## Features

- **Multi-account and farm monitoring:** four independent sessions, XP/h, Gold/h and farming statistics.
- **Built-in Brião calculator:** six-IV quotes, two-sheet comparisons, catalog-based level and evolution simulations, market curves, comparable sales and confidence.
- **Radar RMT and Opportunities:** market references and trends. Coins and Gems remain separate; incomplete listings stay in review and partial estimates stay out of ROI.
- **Financial dashboard and sales:** linked purchase costs, recorded sales, deductions, quantities, holding time and ROI. No automatic market transactions.
- **Native /hunt:** official map forecasts, per-account measurements and single-encounter PvE estimates, shown separately. Coverage depends on map regions read.
- **Night report:** observed farming rates, sample coverage and missing data.
- **Optional Twitch & Kick:** official pages and chat, reward tracking and recorded bonus activation confirmation. Windows users can paste visible amounts or cropped images for local recognition and confirm before saving. Channel switching uses official status where available and was tested with simulated responses.

## Install and update

[Download the portable ZIP](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.1.3/PokeIdle_Hub_Community_1.1.3.zip), verify the [SHA-256 checksum](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.1.3/SHA256_1.1.3.txt), extract it and run **PokeIdle Hub Community.exe**. Electron is included.

In a compatible version, select **Check for updates**, approve the signed download and continue farming. The update applies on the next normal launch. To roll back, select **Restore previous version** and reopen when convenient. Keep your local profile and sessions.

## Limits and security

Radar and stream tools are opt-in in new profiles. Creator catalogs require creator authorization. **Automatic viewer balance lookup, reward redemption and bonus renewal are unavailable in 1.1.3.** Channel switching still needs live validation.

The updater uses Ed25519 signatures and file hashes; the portable executable has no separate Authenticode signature. The ZIP and updater bundle were checked in an isolated environment. Long-running authenticated sessions and GPU/network measurements under real load remain pending.

[Release notes](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/tag/v1.1.3) · [Signed manifest](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.1.3/manifest-1.1.3.json) · [Rollback guide](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.1.3/ROLLBACK_1.1.3.md) · [Report issues](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/issues) · [Support the project](https://livepix.gg/gabrielgiovaninetti)

The calculator includes MIT-licensed components from [Brião Tools](https://github.com/briaoAle/tools). The chat window includes MIT-licensed components from [Idleterino](https://github.com/ViinniSantoos/idleterino/tree/d1f641a33493dc96c699b18a56302ea421951470). This is a free, independent community project, not affiliated with PokeIdle, Twitch or Kick.

## Frequently asked questions

**Do I need four accounts?** Start with C1 and open more sessions as needed. Each session has its own login. Read the [account setup guide](https://gabrielgiovaninettiyankauskas-lab.github.io/pokeidle-hub-community/en/guides/multi-account/).

**Why do two hunts show different rates?** Compare similar sampling windows and account for active bonuses, equipment and costs. The [hunt guide](https://gabrielgiovaninettiyankauskas-lab.github.io/pokeidle-hub-community/en/guides/farm-hunts/) includes a worked example and explains missing samples.

**How do I check the profit on a sale?** Match the purchase to the sale, then verify quantities, deductions and currency. See the [pricing and portfolio guide](https://gabrielgiovaninettiyankauskas-lab.github.io/pokeidle-hub-community/en/guides/price-calculator-market/).

**Can I keep playing after downloading an update?** Yes. The signed update applies at the next normal launch. Electron is included with the portable app.

## Community and support

[Report a problem](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/issues) with the Hub version and the steps you took. Remove identifying details from screenshots and keep account profiles private. Follow the [security policy](SECURITY.md) for sensitive reports.
