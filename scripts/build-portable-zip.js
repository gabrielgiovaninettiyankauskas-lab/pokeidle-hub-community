'use strict';
// build-portable-zip.js — monta o ZIP portátil de uma versão a partir do ZIP oficial 1.1.3
// (base) + o bundle assinado da versão (hub-update-<versão>.json).
// Uso: node scripts/build-portable-zip.js <versão> <base-1.1.3.zip> <hub-update-<versão>.json> <dir-saída>
// Segue o procedimento dos scripts build-portable-stage-1.1.0/1.1.1.js do pacote:
//  - extrai a base 1.1.3; aplica os arquivos do bundle (com verificação SHA-256 por arquivo);
//  - community-entry.js / update-core.js / update-controller.js DEVEM ficar byte-idênticos;
//  - confere o bundle contra o canal assinado (updates/channel.json) da versão;
//  - atualiza NOTAS/ROLLBACK/README/LEIA-ME; regenera SHA256_ARQUIVOS.txt;
//  - empacota o ZIP e gera SHA256_<versão>.txt com os 5 arquivos da release.
// Não toca no kit de assinatura, não assina nada novo, não mexe em dados de jogadores.
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const { execSync } = require('node:child_process');
const [version, baseZip, bundlePath, outDir] = process.argv.slice(2);
if (!version || !baseZip || !bundlePath || !outDir) throw new Error('Uso: node scripts/build-portable-zip.js <versão> <base-1.1.3.zip> <hub-update-<versão>.json> <dir-saída>');
const sha = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
const repoRoot = process.cwd();
const work = fs.mkdtempSync(path.join(repoRoot, '.portable-work-'));
const baseDir = path.join(work, 'base');
const stage = path.join(work, `stage-${version}`);
const portable = path.join(stage, 'PokeIdle Hub Community');
const app = path.join(portable, 'resources', 'app');

execSync(`unzip -q -o "${path.resolve(baseZip)}" -d "${baseDir}"`, { stdio: 'inherit' });
fs.cpSync(baseDir, stage, { recursive: true });

const installer = ['community-entry.js', 'update-core.js', 'update-controller.js'];
const before = {};
for (const n of installer) before[n] = sha(fs.readFileSync(path.join(app, n)));

const bundle = JSON.parse(fs.readFileSync(path.resolve(bundlePath), 'utf8'));
if (bundle.version !== version) throw new Error('Bundle não é ' + version);
let applied = 0;
for (const f of bundle.files) {
  if (installer.includes(f.name)) throw new Error('Bundle contém arquivo do instalador: ' + f.name);
  const data = Buffer.from(f.data, 'base64');
  if (sha(data) !== f.sha256) throw new Error('SHA divergente: ' + f.name);
  const target = path.join(app, f.name);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, data);
  applied++;
}
for (const n of installer) {
  if (sha(fs.readFileSync(path.join(app, n))) !== before[n]) throw new Error('Inicializador/atualizador alterado: ' + n);
}
if (JSON.parse(fs.readFileSync(path.join(app, 'package.json'))).version !== version) throw new Error('Versão do app incorreta');

// Confere o bundle contra o canal assinado da versão (fonte da verdade).
const channel = JSON.parse(fs.readFileSync(path.join(repoRoot, 'updates', 'channel.json'), 'utf8'));
const payload = JSON.parse(Buffer.from(channel.payload, 'base64').toString('utf8'));
if (payload.version !== version) throw new Error('Canal não é ' + version);
if (payload.bundle.sha256 !== sha(fs.readFileSync(path.resolve(bundlePath)))) throw new Error('Bundle diverge do canal assinado');

const repo = 'https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community';
const notas = `# PokeIdle Hub Community ${version}

## Português

- **Conferir Live com 5 segundos e X para fechar.** A janelinha sumia depois de 2 segundos e não tinha botão para fechar. Agora ela fica 5 segundos, mostra o temporizador ("volta em 5s") e tem um X na própria janelinha; se ninguém clicar, fecha sozinha. Expandir para a tela cheia cancela o retorno.
- **Recompensas lidas sozinhas, sem clicar em nada.** O Hub agora lê o painel Twitch/Kick dentro do jogo a cada 5 s, sozinho. A causa principal foi encontrada: quando os dois painéis estavam no jogo, a Twitch vencia e a Kick nunca chegava na lista — agora os dois painéis são lidos. A Central mostra por conta o que a leitura viu (painel achado, quantas recompensas, ou se a leitura falhou) e a última leitura válida com o horário, sem depender de clique nenhum.
- **Conferir Live sem recarregar a live.** Clicar em "Conferir Live" trocava o modo da view e recarregava a página — e o vigia recarregava de volta. Dois recarregamentos por clique, cada um parando a live e os pontos. Agora o botão só mostra a live que já está rodando, sem recarregar nada. A live em segundo plano roda sem parar, como antes.
- **Farm ao Vivo: o gráfico mostra as 4 contas de novo.** As leituras das contas de fundo chegam espaçadas (a leitura percorre o DOM inteiro num renderer de fundo) e o guarda de 20 s apagava as amostras a cada sucesso — a conta nunca formava taxa e a linha sumia. Agora o guarda só apaga quando o vão passa de 120 s, a janela que o cálculo usa: um vão de 25–60 s ainda rende uma taxa real, sem inventar dado.
- **Recompensas viraram uma lojinha.** A lista fundia variantes do mesmo bônus numa só linha (o "+15% XP" de 3h e o de 5h viravam um só) e as mais baratas sumiam. Agora cada oferta é única por bônus + duração + custo: aparecem TODAS, da mais barata para a mais cara, cada uma com o selo da plataforma (roxo na Twitch, verde na Kick), o nome do canal, o custo e o botão de ativar o auto-resgate.
- **Botão de mudo com o estado claro.** A linha de estado lia um campo que nunca existia e ficava em "Mudo: não confirmado" para sempre; o botão era só o texto "Mudo"/"Com som" e parecia invertido. Agora a linha mostra o estado confirmado ("Mudo · volume 100%") e o botão mostra o estado efetivo com ícone e diz a ação. A live continua começando muda; só a clareza mudou.
- **Voz de verdade na Twitch e na Kick.** Desmutar agora limpa o mudo duplo de uma vez: antes o "Sempre mutado" continuava ligado por trás e um gesto nunca bastava. Na Twitch, o desmute/volume passa a valer quando o player fica pronto. Na Kick, a live recarrega com o mudo certo.
- **Atualização que aplica de verdade.** O painel ganhou "Baixar e preparar agora" e, quando fica pronto, "Reiniciar agora para aplicar". Chega de painel que só verifica e diálogo aparecendo do nada.
- **Ver recompensas lista tudo.** Abrir a live, abrir a loja ou clicar em "Ver recompensas" já lista as recompensas do canal aberto, com auto-resgate em 1 clique por recompensa. O saldo virou opcional: sem saldo informado, o resgate dispara quando o boost anterior expira.
- **Lives em segundo plano de verdade.** As lives agora iniciam sozinhas quando há canal selecionado, sem precisar clicar em Iniciar, e ficam rodando minimizadas; se pausar ou falhar, o Hub tenta retomar sozinho, e o topo da Central mostra "Reproduzindo desde HH:MM" ou "Pausada há X min" com botão Retomar. **Som de verdade:** desmutar funciona, com slider de volume por plataforma. **Troca automática sem credencial:** o painel do jogo virou fonte de status, e a Central mostra o motivo quando não troca. **Canal padrão no topo da Central. Qualidade 160p na Twitch** via embed oficial (alvo; na Kick não há rota oficial). **Parar corrigido. Farm ao Vivo mostra as 4 contas de novo:** falha de leitura não apaga mais as amostras e buraco de medição não quebra a série.
- **Twitch & Kick: os bônus agora aparecem.** As recompensas lidas no painel do jogo não são mais descartadas em silêncio: custo com sufixo ("300 pts"), custo vazio e ícone sem tipo não apagam mais a recompensa — ela aparece no seletor, com "custo a confirmar" quando o custo não dá para ler. O seletor mostra todas as recompensas lidas, não só as com %. E quando não há nada para mostrar, o Hub diz o motivo real. **Auto-resgate do +15% com custo padrão:** 300 pontos na Twitch e 200 pontos na Kick, sempre rotulado como "custo padrão"; a confirmação em 2 passos continua conferindo a recompensa e o custo reais no diálogo.
- **Farm ao Vivo: o gráfico não some mais.** No Modo leve o histórico era salvo a cada 120 s, mas o gráfico quebra a série em intervalos acima de 65 s — cada ponto virava uma amostra isolada e nada desenhava. Agora o histórico no Modo leve é salvo a cada 45 s, o gráfico só é desenhado quando o canvas está visível, e o XP/h mantém o último valor conhecido (com ~) em vez de sumir.
- **Auto-resgate duplo**: dois painéis separados, um da Twitch e um da Kick. Dá para resgatar 1 bônus de cada plataforma, e o Hub resgata das duas sempre no automático. Cada painel tem seu canal, sua recompensa preferida, sua reserva e seu limite diário, sem bagunça. O clique automático continua opcional e desativado por padrão, e a confirmação continua em 2 passos.
- Visual premium escuro, Configurações no topo da barra lateral, novo logotipo e janela com cantos arrastáveis. A posição salva é saneada: se a janela abriria em faixa no topo ou fora da tela, ela volta centralizada.
- Aba **Extensões** substitui Plugins C1–C4: busca por nome, **/hunt incluído de fábrica** e pronto para usar. Extensões de terceiros rodam em sessão isolada, sem acesso às contas, cookies ou sessões C1–C4.
- Grade 2x2 **Ver as 4 juntas** com zoom automático para caber na tela, **Farm ao Vivo sempre em ciclo de 5 s** e gráfico contínuo com um ponto em cada medição.
- Cartão **Desempenho** com CPU/RAM reais e modo Normal/Leve. O Modo leve não atrasa mais o Farm ao Vivo. A bateria do jogo é apenas sondada: sem controle visível no jogo, mostra "não detectada".
- Twitch & Kick: escolha de canal e recompensa preferida persistentes, leitura do painel de parceiros mesmo com o painel fechado, **auto-resgate assistido em 2 passos** (clicar na recompensa e confirmar) com clique automático opcional, desativado por padrão. As lives iniciam sozinhas em segundo plano com canal selecionado, ficam rodando minimizadas e retomam sozinhas se pausarem; desmutar funciona, com slider de volume por plataforma; qualidade 160p na Twitch via embed oficial (alvo; na Kick não há rota oficial). O painel de atualização agora tem "Baixar e preparar agora" e "Reiniciar agora para aplicar".
- **Minhas Vendas** minimalista com fotos dos itens quando há fonte real. Painel de atualização visível (abre na frente do jogo), com progresso real e verificação Ed25519.
- Correções: o botão Verificar atualizações abre só o painel novo (sem o diálogo nativo antigo); o atualizador aplica a atualização na próxima abertura normal.

O ZIP portátil e o bundle do atualizador foram verificados em ambiente isolado. A homologação prolongada com contas autenticadas e a medição de GPU e rede sob carga real continuam pendentes. O executável não possui assinatura Authenticode própria; a assinatura Ed25519 protege o canal de atualização.

## English

- **Live Farm: the chart shows all 4 accounts again.** Reads from background accounts arrive spaced out (the read walks the whole DOM in a background renderer) and the 20 s guard wiped the samples on every success — the account never formed a rate and its line vanished. The guard now only wipes past 120 s, the window the calculation uses: a 25–60 s gap still yields a real rate, with no data invented.
- **Rewards became a little shop.** The list merged variants of the same bonus into one line (the 3h and 5h "+15% XP" became one) and the cheapest ones vanished. Each offer is now unique by bonus + duration + cost: ALL of them show, cheapest first, each with the platform badge (purple for Twitch, green for Kick), the channel name, the cost and the 1-click auto-redeem button.
- **Mute button with a clear state.** The status line read a field that never existed and stayed on "Mute: unconfirmed" forever; the button was just the text "Muted"/"With sound" and read as inverted. The line now shows the confirmed state ("Muted · volume 100%") and the button shows the effective state with an icon and states the action. Streams still start muted; only clarity changed.
- **Real sound on Twitch and Kick.** Unmuting now clears the double mute at once: before, "Always muted" stayed on behind the scenes and one gesture was never enough. On Twitch, unmute/volume now applies when the player is ready. On Kick, the stream reloads with the right mute state.
- **An update that actually applies.** The panel now has "Download and prepare now" and, when ready, "Restart now to apply". No more panel that only verifies and dialogs popping up out of nowhere.
- **View rewards lists everything.** Opening the stream, opening the store, or clicking "View rewards" now lists the open channel's rewards, with 1-click auto-redeem per reward. Balance is now optional: without an informed balance, redemption fires when the previous boost expires.
- **Background streams that actually keep running.** Streams now start by themselves when a channel is selected, keep playing while minimized, and the Hub retries on its own if playback pauses or fails; the Central shows "Playing since HH:MM" or "Paused for X min" with a Resume button. **Real sound:** unmuting works, with a per-platform volume slider. **Auto-switch without credentials:** the in-game panel is now a status source, and the Central states the reason when it does not switch. **Default channel at the top of the Central. 160p quality on Twitch** via the official embed (target; Kick has no official route). **Stop button fixed. Live Farm shows all 4 accounts again:** a failed read no longer wipes the samples and a measurement gap no longer breaks the series.
- **Twitch & Kick: bonuses now show up.** Rewards read from the in-game panel are no longer silently dropped: suffixed costs ("300 pts"), empty costs and missing icon types no longer erase a reward — it appears in the picker, with "cost to confirm" when the cost cannot be read. The picker shows every reward read, not only percentage ones. And when there is nothing to show, the Hub states the real reason. **+15% auto-redeem with standard cost:** 300 points on Twitch and 200 points on Kick, always labeled as the standard cost; the 2-step confirmation still checks the real reward and cost in the dialog.
- **Live Farm: the chart no longer disappears.** In Light mode the history was saved every 120 s, but the chart breaks the series at gaps over 65 s — every point became an isolated sample and nothing drew. History in Light mode is now saved every 45 s, the chart only draws when the canvas is visible, and XP/h keeps the last known value (with ~) instead of vanishing.
- **Dual auto-redeem**: two separate panels, one for Twitch and one for Kick. Each panel has its own channel, preferred reward, reserve and daily limit, with no mess. Assisted 2-step auto-redeem is available in this release, with optional auto-click off by default.
- Premium dark theme, Settings at the top of the sidebar, new logo, draggable window corners and sanitized saved window bounds (a degenerate top strip falls back to a centered window).
- **Extensions** tab replaces Plugins C1–C4: search, **/hunt built in** and ready to use. Third-party extensions run in an isolated session with no access to accounts, cookies or C1–C4 sessions.
- 2x2 grid **See all 4 together** with automatic zoom-to-fit, **Live Farm always on a 5 s cycle** and a continuous chart with a dot on every measurement.
- **Performance** card with real CPU/RAM and Normal/Light mode. Light mode no longer slows Live Farm. The in-game battery is only probed: with no visible control, it shows "not detected".
- Twitch & Kick: persistent channel and preferred-reward choice, partner-panel reading even with the panel closed, **assisted 2-step auto-redeem** (click the reward, then confirm) with optional auto-click, off by default.
- Minimalist **My Sales** with item photos when a real source exists. Visible update panel (opens in front of the game) with real progress and Ed25519 verification.
- Fixes: Check for updates opens only the new panel (no legacy native dialog); the updater applies the update on the next normal opening.

The portable ZIP and updater bundle were verified in an isolated environment. Long-running authenticated testing and GPU/network measurements under real load remain pending. The executable has no separate Authenticode signature; the Ed25519 signature protects the update channel.
`;

const rollback = `# Rollback da versão ${version}

Se instalou o ZIP em uma pasta separada, feche o Hub em uma pausa normal do farm e abra o executável da versão anterior. Preserve a pasta de perfil e os arquivos de cada instalação.

Se instalou pelo atualizador, use **Verificar atualizações → Restaurar versão anterior**. Se a atualização estiver pendente, escolha **Cancelar atualização**. Se já estiver ativa, feche e abra o Hub normalmente para voltar à versão anterior.

## English

Keep the previous installation and profile. For a separate portable copy, close the Hub at a convenient time and reopen the previous executable. If you used the updater, select **Check for updates → Restore previous version**, then close and reopen normally. Cancel the pending update from the same dialog if it has yet to be activated.
`;

const readme = `# PokeIdle Hub Community

Aplicativo gratuito e independente para Windows 10/11 x64. Reúne até quatro sessões do PokeIdle, monitor de farm, Central Financeira e ferramentas opcionais de análise.

![Versão ${version}](https://img.shields.io/badge/Vers%C3%A3o-${version}-blue?style=flat-square)
![Windows](https://img.shields.io/badge/Windows-10%20%2F%2011-blue?style=flat-square)
[![Baixar versão ${version}](https://img.shields.io/badge/BAIXAR-V${version}-success?style=for-the-badge&logo=windows)](${repo}/releases/download/v${version}/PokeIdle_Hub_Community_${version}.zip)

[Release e notas](${repo}/releases/tag/v${version}) · [SHA-256](${repo}/releases/download/v${version}/SHA256_${version}.txt) · [Manifesto assinado](${repo}/releases/download/v${version}/manifest-${version}.json) · [Versões anteriores](${repo}/releases)

## Atualizar pelo Hub

Em versões compatíveis, abra **Verificar atualizações** e confirme o download assinado. Continue usando o Hub até uma parada normal. A ${version} será ativada na próxima abertura. O atualizador verifica a assinatura Ed25519 e os hashes do pacote e dos arquivos. Para voltar, use **Verificar atualizações → Restaurar versão anterior** e abra o Hub normalmente quando puder. O perfil e as sessões C1–C4 ficam em \`%APPDATA%\\PokeIdleHubCommunity\`.

Para uma primeira instalação, confira o SHA-256 do ZIP, extraia o conteúdo e abra **PokeIdle Hub Community.exe**. O Electron está incluído. A assinatura Ed25519 se aplica ao canal de atualização. O executável tem distribuição portátil sem assinatura Authenticode própria.

## Recursos e limites da ${version}

- O Radar RMT e a central **Farm Twitch & Kick** começam desativados em perfis novos. O Radar separa Coins de Gemas e identifica estimativas parciais. O precificador local do Brião aceita os seis IVs e exibe cotações, referências de venda e simulações conforme os dados disponíveis.
- **Minhas Vendas** minimalista calcula resultado a partir de compras vinculadas e valores registrados, com foto do item quando há fonte real. O Relatório Noturno mostra as taxas observadas e a cobertura das amostras. O Hub não executa transações no mercado.
- O **/hunt** compara amostras por conta e previsões exibidas no mapa oficial. A cobertura depende das regiões consultadas. A simulação local usa dados de ficha e regras documentadas para um encontro. As previsões do mapa e as medições de farm aparecem separadas.
- A aba **Extensões** tem busca e o /hunt incluído de fábrica. Extensões de terceiros rodam isoladas, sem acesso às contas. A **grade 2x2** mostra as 4 contas juntas com zoom automático. O **Farm ao Vivo** atualiza sempre em 5 s e o gráfico não some mais no Modo leve (histórico salvo a cada 45 s; XP/h mantém o último valor conhecido). Na 1.2.15 o gráfico mostra as 4 contas com farm ativo mesmo com leituras espaçadas. Na 1.2.16 as recompensas são lidas sozinhas a cada 5 s (Twitch e Kick) e o "Conferir Live" não recarrega mais a live. Na 1.2.17 o reinício após atualizar não mostra mais o erro de JavaScript — o desligamento é blindado e a atualização aplica direto. Na 1.2.18 o "Conferir Live" abre numa janelinha flutuante sobre o jogo (tela cheia só se você expandir), e o diagnóstico das recompensas mostra uma sonda da estrutura do painel do jogo quando não acha o painel. Na 1.2.19 a janelinha do "Conferir Live" fica 5 segundos com temporizador visível e X para fechar. Na 1.2.20 as recompensas são lidas direto das APIs oficiais da Twitch e da Kick, com saldo real por canal e sem precisar abrir o painel no jogo; a live travada no "carregando" se recupera sozinha; o desmute continua valendo depois de fechar a janelinha; e ativar o auto-resgate já liga o clique automático nas duas plataformas. Na 1.2.21 o "Conferir Live" abre a página oficial do canal com chat (a janelinha flutuante continua como opção); o som da Twitch sai ao desmutar inclusive depois do comercial; a live presa no anúncio se recupera sozinha; o saldo da Kick é lido dentro da própria live e o auto-resgate dispara na hora quando o saldo cobre o custo; e o baú da Twitch é pego sozinho. Na 1.2.22 o som da Twitch desmutado na página cheia continua em segundo plano depois de fechar o peek: o Hub aprende o desmute no ato e aplica ele na live de fundo. Na 1.2.23 a live da Twitch em segundo plano não congela mais: a view de fundo fica estacionada visível em 1 pixel e continua tocando sozinha, sem peek, mesmo minimizada; a live travada se recupera de verdade (retomada e, se não pegar, recriação da view, só o avanço do vídeo prova que voltou); e desmutar com volume zero restaura o último volume audível. Na 1.2.24 a live de fundo não picota mais: a view de fundo fica estacionada em tamanho real (480×270) atrás da grade, sem pausar; a janelinha flutuante foi removida e o peek é sempre a página cheia; a recuperação só zera com reprodução sustentada; o embed nasce sempre mutado; e minimizar a janela não para mais o áudio. Na 1.2.25 dá para ver o motivo da pausa: quando a Twitch de fundo pausa, o histórico da Central registra se o embed estava escondido, se o peek estava aberto e se a Central estava aberta; o Hub pede ao Chromium para não despriorizar janelas ocluídas, a pausa no comercial retoma rápido, a Central avisa quando a recuperação está suspensa porque o painel está aberto, e o Retomar volta ao jogo antes de recarregar. Na 1.2.26 não há mais áudio dobrado com o peek aberto (o fundo fica mutado enquanto a página cheia está aberta); a "travada" com a Central aberta diz a verdade e o histórico registra a sonda também na travada; a Kick mostra o motivo real quando o saldo não é lido; e o auto-resgate dispara na hora que o saldo cobre custo + reserva, nas duas plataformas. Na 1.2.27 o som não trava mais em "aguardando reprodução": o player nunca desmuta antes de tocar, e o resumo da retomada diz a verdade quando o Chrome bloqueia o play; o resgate preso em "aguardando-confirmacao" agora sai (o clique espera a loja carregar e o pendente preso é tentado de novo quando o saldo cobre o custo); a caixa da Kick sempre mostra o estado e diz para entrar na Kick dentro do Hub quando o saldo não é lido; e o histórico registra a sonda também na "aguardando reprodução". Na 1.2.28 a Kick "sem resposta" foi corrigida em 6 frentes: o Hub relê o saldo na hora do login dentro do Hub, cada formato de falha tem o seu motivo (com o HTTP), o erro do fallback aparece junto com o do Bearer, a última falha mostra a hora da tentativa, o Bearer tem timeout de 20 s, e toda falha mostra o que fazer; e a sonda de visibilidade agora registra também "falha de carregamento" e "falha do player". Na 1.2.29 acabou o 1.0.10 no painel de atualização (agora lê a versão do app em execução, a mesma fonte do rodapé); o POST de resgate da Kick ganhou timeout de 20 s; e a Central diz "Com som — aguardando início" ao desmutar com o fundo ainda carregando. Na 1.2.30 o fundo da Twitch voltou para a página cheia do canal, porque assistir pelo player embutido não ganha pontos (regra da Twitch); a qualidade na Twitch fica no Auto, sem 160p forçado, e a Central mostra se o fundo conta ou não conta pontos. Na 1.2.31 a leitura da Kick foi corrigida (o canal vinha direto da API, sem o embrulho {"data"} — agora as 12 recompensas da Kick aparecem); o aviso de "Auto-resgate armado" (ou o erro) fica visível até a próxima ação; fechar o peek retoma o fundo na hora; e a lojinha virou grade de cartões por plataforma. Na 1.2.32 o botão "Armado ✓" da lojinha compara pela identidade da recompensa (id interno, id da API ou chave + duração + custo) em vez do texto do nome — antes, o registro com o nome curto ("+15% XP") nunca batia com a linha da API ("Bônus +15% XP PokeIdle") e o botão nunca virava, mesmo armado. Na 1.2.33 armar a base (+15% XP) nunca mira a variante de 10h — a identidade armada é chave + duração + custo em todo lugar (formulário, armar, avaliação e lojinha) — e o resgate da Kick verifica o saldo para confirmar se a compra saiu depois do tempo esgotado, com o motivo visível na caixa. Na 1.2.34 o retry de um resgate preparado voltou a funcionar (a trava que impede retentar o mesmo saldo sem mudança nunca tinha sido declarada, desde a 1.2.27); o "Já resgatei" agora confirma o pendente da plataforma do botão clicado e, se falhar, o motivo e a hora ficam na caixa da plataforma; e o auto-resgate acumula — depois de um resgate confirmado, a máquina volta a comprar assim que o saldo cobrir de novo, sem esperar a ativação no jogo. Na 1.2.35 a opção "Acumular boost" chegou por plataforma no formulário do auto-resgate (ligada por padrão) — ligada, a máquina compra de novo mesmo com o boost ativo no jogo, empilhando, sem esperar a expiração; desligada, espera o boost expirar antes de comprar de novo; a opção é persistida por plataforma e a caixa mostra o estado em cada caso. Na 1.2.36 a pausa da Twitch foi corrigida: o progresso sustentado tira a live de \"pausada\", o watchdog roda uma execução por vez e não recria views saudáveis, a view de fundo nasce mutada e a retomada acontece na troca de peek. Na 1.2.37 o resgate que se confirma sozinho: a confirmação aceita chave + custo quando o id guardado está desatualizado, a Kick tenta o nome do canal primeiro e só cai para o id numérico no 404 \"Channel not found\", e o pendente preso se cura sozinho sem clique manual. Na 1.2.38 o Rotom Sniper (v1.5.10) passou a vir incluído e ligado por padrão, como o /hunt — compra e vende sozinho no mercado e na loja, sem confirmação, e pode ser desligado na aba EXTENSÕES. Na 1.2.39 o cartão do Rotom na aba EXTENSÕES ganhou o botão \"Abrir painel do Rotom Sniper\", que abre o Cockpit numa janela do Hub e edita as regras da conta C1. Na 1.2.40 abrir e minimizar o app não mostra mais o diálogo de erro de JavaScript no processo principal — minimizar zerava o tamanho da janela e o resize caía no ramo da grade sem nenhuma célula; agora o resize sai cedo com a janela minimizada ou com tamanho zero, e um bounds ausente nunca derruba o processo.
- As páginas e o login de streaming são oficiais. O catálogo depende de autorização do criador. O **auto-resgate assistido** existe nesta versão em **dois painéis separados**, um da Twitch e um da Kick: cada um com seu canal, sua recompensa preferida, sua reserva e seu limite diário; o Hub prepara o resgate em 2 passos e só confirma com o mesmo bônus e custo; ativar o auto-resgate já liga o clique automático (dá para desligar depois, se preferir só o aviso). **As recompensas lidas no painel do jogo agora aparecem no seletor** — custo com sufixo, custo vazio e ícone sem tipo não apagam mais a recompensa — e o **+15% usa o custo padrão de 300 pontos na Twitch e 200 pontos na Kick**, sempre rotulado como padrão. Na 1.2.15 elas aparecem numa lojinha, da mais barata para a mais cara, com selo da plataforma e nome do canal, e o botão de mudo mostra o estado atual (Com som/Mudo). Na 1.2.16 os painéis Twitch e Kick são lidos sozinhos a cada 5 s, sem clicar em nada, e o "Conferir Live" não recarrega mais a live. **A renovação automática continua indisponível.** O saldo agora é lido direto das APIs oficiais da Twitch e da Kick e aparece na Central por canal. Um número copiado ou um recorte colado no campo de pontos pode ser lido localmente no Windows. Você confirma o valor antes de salvar. A confirmação de ativação usa o prazo observado no PokeIdle quando corresponde a um recebimento registrado.
- A troca opcional de canais usa status oficial quando disponível e foi exercitada com respostas simuladas. A homologação prolongada com contas autenticadas e a medição de GPU e rede sob carga real continuam pendentes. O perfil pessoal e o farm em execução ficaram fora dos testes.

## Créditos e suporte

Componentes do [Brião Tools](https://github.com/briaoAle/tools) e da janela de chat do [Idleterino](https://github.com/ViinniSantoos/idleterino/tree/d1f641a33493dc96c699b18a56302ea421951470) são usados sob licença MIT. O Hub é um projeto de comunidade sem afiliação oficial ao PokeIdle. Relate problemas em [Issues](${repo}/issues), sem incluir cookies, senhas ou dados pessoais.

## English

PokeIdle Hub Community ${version} is a free unofficial Windows 10/11 x64 companion with four separate game sessions, farm monitoring, a local calculator, market analysis and sales tracking.

Use **Check for updates** in a compatible version and accept the signed download. The update applies the next time you open the Hub normally. For a fresh install, verify the ZIP checksum, extract it and start **PokeIdle Hub Community.exe**. The release includes rollback instructions. The updater uses Ed25519 signatures. The portable executable has no separate Authenticode signature.

Radar and stream tools are opt-in in new profiles. Assisted 2-step auto-redeem is available in this release in two separate panels, one for Twitch and one for Kick, each with its own channel, preferred reward, reserve and daily limit; arming auto-redeem already turns on the auto-click (you can turn it off afterwards for assisted-only). Rewards read from the in-game panel now show up in the picker — suffixed costs, empty costs and missing icon types no longer erase a reward — and the +15% uses the standard cost of 300 points on Twitch and 200 points on Kick, always labeled as standard. Automatic viewer balance lookup is now available through the official Twitch and Kick APIs; bonus renewal is unavailable. You can review and save points read locally from pasted text or a cropped image on Windows. The hunt panel labels official forecasts and observed measurements separately. Stream switching was tested with simulated status responses. Long-running testing with authenticated accounts and live GPU/network measurements remain pending.
`;

for (const n of ['NOTAS_1.1.3.md', 'ROLLBACK_1.1.3.md', 'README-1.1.3.md']) {
  const p = path.join(stage, n);
  if (fs.existsSync(p)) fs.rmSync(p);
}
fs.writeFileSync(path.join(stage, `NOTAS_${version}.md`), notas);
fs.writeFileSync(path.join(stage, `ROLLBACK_${version}.md`), rollback);
fs.writeFileSync(path.join(stage, `README-${version}.md`), readme);
fs.writeFileSync(path.join(portable, 'LEIA-ME.txt'), readme);

const hashFile = path.join(portable, 'SHA256_ARQUIVOS.txt');
const lines = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isSymbolicLink()) throw new Error('Link simbólico no pacote: ' + full);
    if (e.isDirectory()) walk(full);
    else if (e.isFile() && full !== hashFile) {
      const rel = path.relative(portable, full).replaceAll('\\', '/');
      lines.push(`${sha(fs.readFileSync(full))}  ${rel}`);
    } else if (!e.isFile()) throw new Error('Entrada não suportada: ' + full);
  }
})(portable);
lines.sort((a, b) => a.localeCompare(b, 'en'));
fs.writeFileSync(hashFile, lines.join('\n') + '\n');

fs.mkdirSync(path.resolve(outDir), { recursive: true });
const zipName = `PokeIdle_Hub_Community_${version}.zip`;
execSync(`cd "${stage}" && zip -r -q "${path.resolve(outDir, zipName)}" "NOTAS_${version}.md" "README-${version}.md" "ROLLBACK_${version}.md" "PokeIdle Hub Community"`, { stdio: 'inherit' });
fs.copyFileSync(path.join(repoRoot, 'updates', 'channel.json'), path.join(path.resolve(outDir), `manifest-${version}.json`));
fs.copyFileSync(path.join(stage, `NOTAS_${version}.md`), path.join(path.resolve(outDir), `NOTAS_${version}.md`));
fs.copyFileSync(path.join(stage, `ROLLBACK_${version}.md`), path.join(path.resolve(outDir), `ROLLBACK_${version}.md`));
const relFiles = [
  [zipName, path.resolve(outDir, zipName)],
  [`hub-update-${version}.json`, path.resolve(bundlePath)],
  [`manifest-${version}.json`, path.join(path.resolve(outDir), `manifest-${version}.json`)],
  [`NOTAS_${version}.md`, path.join(path.resolve(outDir), `NOTAS_${version}.md`)],
  [`ROLLBACK_${version}.md`, path.join(path.resolve(outDir), `ROLLBACK_${version}.md`)],
];
fs.writeFileSync(
  path.join(path.resolve(outDir), `SHA256_${version}.txt`),
  relFiles.map(([n, p]) => `${sha(fs.readFileSync(p))}  ${n}`).join('\n') + '\n'
);
console.log(JSON.stringify({
  version, bundleFiles: bundle.files.length, applied, portableFiles: lines.length,
  zip: zipName, zipBytes: fs.statSync(path.resolve(outDir, zipName)).size,
  zipSha256: sha(fs.readFileSync(path.resolve(outDir, zipName)))
}));
fs.rmSync(work, { recursive: true, force: true });
