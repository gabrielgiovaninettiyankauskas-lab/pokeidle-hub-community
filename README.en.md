# PokeIdle Hub Community

Compare up to four accounts, track farming sessions and manage purchases and sales in one window. The Hub is free and portable.

**Already using 1.3.1?** Choose **Verificar atualizações**, wait for **1.3.2**, select **Baixar e preparar agora** and confirm **Baixar atualização**. The update applies next time you open the Hub.

**New installation** · [Download Windows 10/11 x64 ZIP](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.2/PokeIdle_Hub_Community_1.3.2.zip) · [SHA-256](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.2/SHA256_1.3.2.txt) · [Rollback](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.2/ROLLBACK_1.3.2.md)

[Release notes](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/tag/v1.3.2) · [Website and guides](https://gabrielgiovaninettiyankauskas-lab.github.io/pokeidle-hub-community/en/) · [Português](README.md) · [Signed manifest](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.2/manifest-1.3.2.json)

![1.3.0 decision dashboard with simulated data](imagens/painel-1-3-0.png)

## What's new in 1.3.2

- **No startup prompt.** Open the Hub directly. If you previously declined statistics, online counting stays off.
- **Online count.** Choose whether to participate in Configurações. Basic counting uses an empty signal. Version reporting and history require separate permission.
- **Rotom Sniper.** The Hub preserves corrupted preferences and leaves Rotom inactive. Activation requires a successful save before loading the extension.

By default the Hub sends an empty signal every 2 minutes while open, even when minimized, to estimate online sessions. Earlier opt-outs stay off. Disable in Configurações or press Ctrl+Shift+F9.

The basic counter adds signals over the last 2 minutes without a device ID or app version. Each session can run up to four accounts. Delays and restarts can affect estimates. If you approved history, a random profile ID and the version are still sent instead of the empty signal. Daily records last up to 90 days. The connection processes your IP, but the statistics database does not store IP addresses, passwords, cookies or game data. In Configurações, uncheck history for count-only mode, opt out completely, or select “Desativar e apagar histórico” and confirm while online.

## Windows 10 or 11, 64-bit

1. Download the full ZIP, check its SHA-256 and use **Extract All** in a new folder. Keep the old copy.
2. Close the previous Hub when you can end your session. Both copies share the same profile. To preserve your current state, back up `%APPDATA%\PokeIdleHubCommunity` while the Hub is closed.
3. Run **PokeIdle Hub Community.exe** from the new folder. Check **Extensões** before playing. Rotom Sniper is enabled by default and can buy and sell in-game items automatically when automation is active. Disable the extension if you prefer.
4. Select **Farm ao vivo → Comparar contas**. See [rollback instructions](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.2/ROLLBACK_1.3.2.md) to return to an older version.

The portable executable has no project Authenticode signature. Keep Windows protections enabled.

[Windows tests](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/actions/runs/51774778616) covered startup, grid, sidebar, comparison and window restoration using an isolated profile and simulated data. Layouts were tested from 900 × 650 to 2560 × 1440. Extended use with signed-in accounts still needs validation.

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
