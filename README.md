# 🎮 PokeIdle Hub Community — PokeIdle Multi Account Manager

**Seu farm. Suas contas. Tudo em um só lugar.** Aplicativo gratuito e não oficial para Windows 10/11 x64. Reúne até quatro sessões independentes do PokeIdle.io, monitoramento do farm e uma Central Financeira local.

🌎 **English:** Free unofficial Windows companion with up to four separate PokeIdle sessions, farming statistics, financial tools and optional market intelligence. [English guide](#english--pokeidle-multi-account-app-for-windows).

![Versão](https://img.shields.io/badge/Vers%C3%A3o-1.1.0-blue?style=flat-square)
![Windows](https://img.shields.io/badge/Windows-10%20%2F%2011-blue?style=flat-square)
![Gratuito](https://img.shields.io/badge/100%25-Gratuito-green?style=flat-square)
![Radar](https://img.shields.io/badge/Radar%20RMT-Opcional-bluegreen?style=flat-square)

[![BAIXAR AGORA — V1.1.0](https://img.shields.io/badge/BAIXAR%20AGORA-V1.1.0-success?style=for-the-badge&logo=windows)](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.1.0/PokeIdle_Hub_Community_1.1.0.zip)

**Versão 1.1.0 · Windows x64 · Radar e Farm Twitch & Kick desativados por padrão.**

[Download direto](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.1.0/PokeIdle_Hub_Community_1.1.0.zip) · [Notas em português e inglês](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/tag/v1.1.0) · [Todas as versões](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases)

**SHA-256 do ZIP portátil:** `0066b30d283a69e4fdc37e55b452c26b3e5607f96cd7a831512cae24e3ff47f8`.

## 🚀 Recursos

- 🎮 Até quatro sessões independentes, com monitoramento de XP/h, Gold/h, abates e farm em segundo plano.
- 💰 Central Financeira com patrimônio por conta, registros, compras RMT, investimento e Calculadora ROI.
- 🔎 Radar RMT Intelligence opcional: ofertas visíveis no jogo, vendas equivalentes, tendências, liquidez relativa, disponibilidade observada, taxas e ROI conservador. **Desativado por padrão** até homologação com contas reais.
- 💎 Integração local com componentes MIT do precificador do Brião. Uma ficha completa com seis IVs fornece preço rápido, justo e de espera. Anúncios com apenas IV total recebem estimativa **parcial**, identificada e excluída do ROI.
- 🔄 Atualizações Ed25519 verificadas e ativadas na próxima abertura normal. Nenhum reinício automático.
- 🎥 Farm Twitch & Kick opcional: canais adicionados manualmente, player oficial aberto no navegador por clique, comandos para copiar, lembretes iniciais de 11 minutos e metas/recompensas registradas manualmente. Não envia mensagens nem resgata pontos automaticamente.
- 📦 Alertas de capturas, revisão do Depot, gráficos e integração manual com ChatGPT.
- 🔒 Perfil e sessões locais. O Hub não executa compras ou vendas automaticamente.

## 📥 Instalação — Windows 10/11 x64

1. Baixe o ZIP da release e confira o SHA-256 publicado acima.
2. Clique com o botão direito no arquivo e selecione **Extrair Tudo**. Mantenha a pasta extraída em local permanente; não execute dentro do ZIP.
3. Abra **PokeIdle Hub Community.exe**. O Electron já está incluído; não é necessário Python, PowerShell ou privilégio de administrador.
4. Entre nas suas próprias contas em C1–C4, conforme as regras do jogo. Uma conta também funciona.

O Hub tenta criar um atalho para a pasta na primeira abertura. Se mover o aplicativo, abra o executável na nova pasta para atualizar o atalho. Internet é necessária para o jogo e para consultar dados públicos quando o Radar estiver ativo.

## 🆕 Novidades da 1.1.0

O Radar opcional combina as ofertas **realmente exibidas** no mercado com vendas concluídas capturadas da tabela do jogo, registros manuais e histórico público do Brião. Dados em Coins e Gemas nunca são tratados como a mesma moeda. A calculadora permite simular Gemas → Pokémon → Coins → Fragmentos/Chave → Gemas com custos e taxas informados pelo usuário. Um ROI entre moedas só aparece quando há vendas equivalentes na moeda de saída e custo da rota informado. O histórico público em Gemas, sozinho, não valida uma revenda em Coins.

O cálculo do Brião roda em um worker separado, com cache público compartilhado pelas quatro contas. Não há código JavaScript remoto executado. O Radar permanece desligado até você marcar **Central financeira → Configuração de estratégia → Radar RMT Intelligence**. Os avisos são opcionais e configuráveis. Confira sempre a ficha, anúncio e regras atuais antes de negociar.

A central **Farm Twitch & Kick** fica na barra lateral e também começa desligada. Adicione manualmente URLs oficiais dos canais que você escolheu, acompanhe a live no navegador, configure comando e lembrete por canal, anote pontos e confirme recebimento/ativação de bônus. O Hub não identifica automaticamente canais parceiros, saldo, elegibilidade, lives ou recompensas. A conta beneficiada é determinada pelo sistema de parceria, não por C1. Sem credenciais e permissão oficial, o Hub não faz login OAuth interno, reproduz lives ocultas, envia chat, coleta pontos ou resgata bônus por cliques simulados. Um bônus de 15% de XP por 300 pontos é apenas um exemplo: configure os valores reais do criador.

Para usar o chat, clique **Abrir transmissão oficial** ou **Abrir chat oficial** no card do canal e entre na sua conta na página oficial da Twitch ou Kick. O vídeo e o chat ficam nessa página; se houver um resgate disponível, confirme ali manualmente. Para economizar dados, abra **Configurações → Qualidade** no player e escolha a menor opção oferecida pela transmissão. O botão **Voltar ao Hub** minimiza a central no aplicativo; a página oficial permanece sob seu controle no navegador. O Hub não verifica se assistir com a janela minimizada mantém a elegibilidade para pontos do parceiro.

As [notas completas da versão](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/tag/v1.1.0) descrevem correções, desempenho, segurança e limites.

## 🔄 Atualizar pelo Hub

Se você usa a **1.0.11**, clique **Atualizar**, confirme o download assinado e continue jogando. A 1.1.0 será ativada somente depois que você fechar e abrir o Hub normalmente em momento conveniente. Não substitua arquivos manualmente nem interrompa o farm. O atualizador valida assinatura Ed25519, hash do bundle e hash de cada arquivo. A atualização não altera as partições C1–C4 nem apaga dados locais.

Para versões antigas sem atualizador compatível, use o ZIP completo em uma pasta separada. A 1.0.8 não tem atualização automática. A atualização 1.0.10 → 1.0.11 e o rollback foram testados em ambiente isolado; mantenha o histórico da [release 1.0.11](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/tag/v1.0.11).

**Rollback:** se a 1.1.0 estiver apenas preparada, cancele no diálogo **Atualizar**. Após ativar, encerre o farm normalmente, use **Atualizar → Restaurar versão anterior** e abra o Hub outra vez. A versão anterior esperada é a 1.0.11. Preserve `%APPDATA%\PokeIdleHubCommunity` e os cookies. Se precisar do ZIP, extraia a 1.0.11 em outra pasta; nunca misture arquivos. Consulte o guia de rollback incluído no ZIP.

## 💎 Precificador, taxas e limites dos dados

O [Precificador original do Brião](https://briaoale.github.io/tools/precificador-pokemon/), [Tendências](https://briaoale.github.io/tools/tendencias/) e Simulador continuam acessíveis na visualização isolada. O motor local incorpora componentes do [projeto Brião Tools](https://github.com/briaoAle/tools), copyright 2026 briaoAle, licença MIT, commit fixado `c9786bf298ca2a27577ba40a2f2638abbd02e200`. A licença acompanha o pacote.

As taxas de venda e anúncio foram conferidas nos [termos oficiais do PokeIdle em 02/12/2026](https://pokeidle.io/terms). Confirme valores atuais no jogo. O Radar nunca inventa seis IVs, adicionais, preço em Coins, horário de publicação ou probabilidade de venda. Liquidez e score são **relativos e heurísticos**; vendas concluídas não revelam anúncios que ficaram sem vender. O motor do Brião tem limitação conhecida para refino.

O indicador HTTP do farm mostra uma entrada passiva da página: tempo até a primeira resposta ou duração HTTP, não ping. O aumento temporário relatado após a 1.0.11 não foi reproduzido nem atribuído a uma causa. `farm.js` e sua exibição são iguais aos da 1.0.10/1.0.11.

## 🎯 Extensão /hunt

Se desejar, instale [/hunt for PokeIdle](https://chromewebstore.google.com/detail/hunt-for-pokeidle/mhnplloljgchpfpcpbhmcokmnefodjnh) no Chrome ou Edge, importe pelo botão do Hub e recarregue as contas quando for conveniente. A extensão de terceiros não faz parte do ZIP.

## 🔒 Privacidade, segurança e homologação

Sessões e dados financeiros ficam em `%APPDATA%\PokeIdleHubCommunity`. Não compartilhe essa pasta, cookies, credenciais nem backups pessoais. Nenhum token Twitch/Kick é armazenado pela central manual ou distribuído no pacote. O executável não possui assinatura digital de código própria; a assinatura Ed25519 protege especificamente o **canal de atualização**. Se Windows ou navegador emitir alerta, confira a origem e o hash; não desative proteções para forçar a execução.

O farm com contas reais por 48–72 horas **ainda não foi homologado** nesta versão. Por isso, Radar RMT e Farm Twitch & Kick ficam desativados por padrão. Um protocolo de homologação está incluído no ZIP. O projeto é gratuito, independente e não oficial; respeite os termos do PokeIdle, da Twitch, da Kick e dos criadores.

Relate problemas em [Issues](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/issues), sem publicar senhas, cookies ou informações pessoais.

## ❓ Perguntas frequentes

**Como usar quatro contas?** Abra o Hub e alterne entre C1–C4. Cada uma tem sessão independente. Use apenas contas permitidas pelo jogo.

**O Radar compra Pokémon?** Não. Ele lê ofertas visíveis, compara referências e mostra estimativas; negociação e confirmação são manuais.

**Posso usar o Brião sem os seis IVs?** O card mostra somente referência parcial identificada. Para precificação individual, cole a ficha completa com seis IVs no Radar ou no precificador original.

**Twitch/Kick coleta pontos ou envia `$pescar` a cada 11 minutos?** Não. O Hub abre o player oficial por sua ação, permite salvar/copiar o comando e gera lembretes locais quando você marca acompanhamento manual. Pontos e bônus são registros manuais. Automação exigiria mecanismo e permissão oficial do parceiro e das plataformas.

**O Hub é oficial do PokeIdle?** Não. É um projeto da comunidade, sem vínculo com o jogo ou as plataformas de streaming.

## English — PokeIdle multi-account app for Windows

PokeIdle Hub Community 1.1.0 is a free, unofficial Windows 10/11 x64 companion for up to four separate PokeIdle game sessions. It includes farming statistics, a financial dashboard, investment history, a manual ROI calculator and an **optional, default-off** RMT Intelligence radar.

**Download:** [PokeIdle_Hub_Community_1.1.0.zip](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.1.0/PokeIdle_Hub_Community_1.1.0.zip) · SHA-256 `0066b30d283a69e4fdc37e55b452c26b3e5607f96cd7a831512cae24e3ff47f8`. Extract the entire ZIP into a permanent folder and run **PokeIdle Hub Community.exe**. Electron is included; Python, PowerShell and administrator rights are not required.

If you have **1.0.11**, click **Update**, approve the verified download and launch the Hub normally when convenient. It never restarts the farm automatically. To roll back, cancel a pending update or, after activation, close farming normally, choose **Update → Restore previous version**, and launch again. Keep your local profile and cookies. The expected prior version is 1.0.11.

The optional radar uses local observed offers and sales, public Brião Gem sales, a pinned local worker, relative trends and liquidity, and user-entered route costs. A full price quote needs all six IVs. Partial quotes are labeled and never used as Coin ROI. No sale probability or unknown attributes are invented. Fees were checked against the [PokeIdle terms](https://pokeidle.io/terms) on December 2, 2026. The app does not buy or sell automatically.

The optional Twitch/Kick panel lets you manually add official channel URLs, open the official player in your browser, save/copy per-channel commands, receive 11-minute local reminders, and track user-entered point goals and reward history. It does **not** connect via OAuth, determine online status or viewer balance, send chat, collect points, or redeem rewards automatically. PokeIdle partner rewards may differ from native platform points; enter the real channel rules. Both new modules default to off pending real-account validation.

The **Open official stream** and **Open official chat** controls open the channel's official page, where video and chat are available under the platform's login. Redeem any available reward there manually. In the official player, choose the lowest available option under **Settings → Quality** to reduce data use. **Back to Hub** hides the companion panel while the browser page remains under your control. Reward eligibility while minimized is determined by the partner, not verified by the Hub.

No 48–72 hour live farm validation was performed. The reported HTTP timing spike after 1.0.11 was not reproduced or assigned a cause; that metric is passive HTTP timing, not ping. Existing C1–C4 sessions, cookies and the signed updater remain unchanged. The executable lacks a code-signing certificate; Ed25519 signs only the update channel. Do not bypass Windows or browser warnings. [Release notes](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/tag/v1.1.0) · [Issues](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/issues).

---

**Projeto gratuito, independente e não oficial. Marcas e ferramentas de terceiros pertencem aos titulares.**
