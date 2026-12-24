# PokeIdle Hub Community

Compare up to four accounts, track farming sessions and manage purchases and sales in one window. The Hub is free and portable.

**Already using 1.2.40?** Choose **Verificar atualizações**, wait for **1.3.0**, select **Baixar e preparar** and confirm **Baixar atualização**. The update applies next time you open the Hub.

**New installation** · [Download Windows 10/11 x64 ZIP](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.0/PokeIdle_Hub_Community_1.3.0.zip) · [SHA-256](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.0/SHA256_1.3.0.txt) · [Rollback](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.0/ROLLBACK_1.3.0.md)

[Release notes](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/tag/v1.3.0) · [Website and guides](https://gabrielgiovaninettiyankauskas-lab.github.io/pokeidle-hub-community/en/) · [Português](README.md) · [Signed manifest](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.0/manifest-1.3.0.json)

![1.3.0 decision dashboard with simulated data](imagens/painel-1-3-0.png)

*1.3.0 decision dashboard with simulated data*

## What's new in 1.3.0

- **Comparar contas** opens a chart for C1–C4 in the decision dashboard. Compare Pokémon XP, trainer XP, gold, profit or kills per hour over 5 minutes to 24 hours, depending on session data.
- **Farm ao vivo** shows recent results per account in the sidebar. The finance panel has a new layout. The 2×2 grid and collapsible sidebar are still available.
- **Configurações → Visual clássico** switches back immediately. The Hub remembers your preference locally. The comparison panel now opens correctly after you minimize and restore the window.
- **Optional usage reporting** is off for new profiles and keeps your 1.2.41 choice. If enabled, a random profile ID and the app version are sent every two minutes while the Hub is open, including when minimized. Farm data stays local. Use **Ctrl+Shift+F9** to review, disable or request deletion.
- **Canal estável** shows the published version even if it matches the installed one.

## Windows 10 or 11, 64-bit

1. Download the full ZIP, check its SHA-256 and use **Extract All** in a new folder. Keep the old copy.
2. Close the previous Hub when you can end your session. Both copies share the same profile. To preserve your current state, back up `%APPDATA%\PokeIdleHubCommunity` while the Hub is closed.
3. Run **PokeIdle Hub Community.exe** from the new folder. Check **Extensões** before playing. Rotom Sniper is enabled by default and can buy and sell in-game items automatically when automation is active. Disable the extension if you prefer.
4. Select **Farm ao vivo → Comparar contas**. See [rollback instructions](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.0/ROLLBACK_1.3.0.md) to return to an older version.

If you're on the 1.3.0 preview, the version number is unchanged. For the official build, extract the ZIP to a new folder, close the preview and open the new copy. Both copies share your profile.

The portable executable has no project Authenticode signature. Keep Windows protections enabled.

[Windows tests](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/actions/runs/51621978565) covered startup, grid, sidebar, comparison and window restoration using an isolated profile and simulated data. Layouts were tested from 900 × 650 to 2560 × 1440. Extended use with signed-in accounts still needs validation.

[Windows update and rollback test](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/actions/runs/51634163929)

## Tools

| Tool | What it does |
| --- | --- |
| Accounts | Switch among four independent sessions or use the 2×2 grid. |
| Farm and hunts | Compare rates, track night sessions and simulate PvE encounters. |
| Brião price calculator and RMT radar | Review estimated prices and market trends. |
| Finance and sales | Track inventory, purchases, fees, profit and ROI. |
| Twitch and Kick | Manage channels, reward preferences, reserves and daily limits. |
| Extensions | Manage /hunt and Rotom Sniper. |

[Farm monitor](screenshots/hub-em-uso.png) · [Finances](screenshots/patrimonio.png) · [Purchase history](screenshots/compras-rmt.png)

---

## Guides and support

Use [one to four accounts](https://gabrielgiovaninettiyankauskas-lab.github.io/pokeidle-hub-community/en/guides/multi-account/), [compare hunts](https://gabrielgiovaninettiyankauskas-lab.github.io/pokeidle-hub-community/en/guides/farm-hunts/) and [estimate profit](https://gabrielgiovaninettiyankauskas-lab.github.io/pokeidle-hub-community/en/guides/price-calculator-market/). Check automatic clicks, daily limits and reserves before enabling reward redemption on either streaming service. In-game confirmation determines whether a boost is active.

[All releases](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases) · [Release history in Portuguese](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/blob/23981852400c37ec0ef43cbbc799298d9903ae3e/README.md) · [Report a bug](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/issues) · [Voluntary support](https://livepix.gg/gabrielgiovaninetti)

Remove personal details before reporting an issue. Never share passwords, cookies or your profile. Respect the rules of the game and each platform.

Thanks to [Brião Tools](https://github.com/briaoAle/tools) and [Idleterino](https://github.com/ViinniSantoos/idleterino/tree/d1f641a33493dc96c699b18a56302ea421951470) for their MIT-licensed components. This is an independent community project with no official affiliation with PokeIdle, Twitch or Kick.
