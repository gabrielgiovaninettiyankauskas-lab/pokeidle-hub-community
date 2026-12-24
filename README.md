> **Esta branch contém a prévia 1.2.41 com estatísticas opcionais.** [Veja como instalar e testar](updates/preview/1.2.41/README.md). Os links abaixo continuam apontando para a versão estável 1.2.40.

# PokeIdle Hub Community

PokeIdle: gerencie até quatro contas em uma janela com o PokeIdle Hub Community para Windows 10 e 11 de 64 bits. Acompanhe XP/h e Gold/h por sessão, compare hunts e organize compras, vendas e patrimônio na Central Financeira.

[![Baixar - Windows 10/11](https://img.shields.io/badge/Baixar-Windows_10%2F11-2ea043?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.2.40/PokeIdle_Hub_Community_1.2.40.zip) [![Versão 1.2.40](https://img.shields.io/badge/Vers%C3%A3o-1.2.40-77e6cf?style=for-the-badge)](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/tag/v1.2.40) [![Apoiar no LivePix](https://img.shields.io/badge/Apoiar-LivePix-9b59b6?style=for-the-badge)](https://livepix.gg/gabrielgiovaninetti)

**[Baixar a versão 1.2.40 para Windows](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.2.40/PokeIdle_Hub_Community_1.2.40.zip)** · [Notas da versão](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/tag/v1.2.40) · [Site e guias em português](https://gabrielgiovaninettiyankauskas-lab.github.io/pokeidle-hub-community/) · [English documentation](README.en.md)

![PokeIdle Hub Community com ferramentas para farm, mercado e até quatro contas](imagens/capa.webp)

## O que você pode fazer no Hub

| Recurso | O que você pode fazer |
| --- | --- |
| 🎮 **Multi Account** | Gerenciar até quatro sessões independentes. |
| 📊 **Monitor de Farm** | Acompanhar XP/h, Gold/h e abates por conta. |
| 💎 **Precificador Brião** | Avaliar Pokémon, comparar fichas e simular níveis e evoluções. |
| 🔎 **Radar RMT** | Consultar referências de mercado, tendências e oportunidades. |
| 💰 **Central Financeira** | Organizar patrimônio, investimentos, compras e custos. |
| 📈 **Minhas Vendas** | Acompanhar resultados, descontos, quantidades e tempo em carteira. |
| 🎯 **/hunt nativo** | Comparar hunts, previsões oficiais e simular um encontro PvE. |
| 🌙 **Relatório Noturno** | Analisar taxas observadas e cobertura das medições. |
| 🎥 **Twitch & Kick** | Organizar canais, acompanhar recompensas e expiração de bônus. |
| 🔄 **Atualizador** | Receber atualizações assinadas e restaurar a versão anterior. |
| 🧩 **Extensões** | Instalar e gerenciar extensões, com o /hunt embutido e pronto para usar. |
| 🖥️ **Grade 2x2** | Ver as quatro contas juntas, com zoom de ajuste. |
| ⚡ **Desempenho** | Acompanhar CPU e RAM reais do Hub por modo. |

---

## 🖼️ Veja o Hub em ação

Selecione uma captura para abrir a imagem original e ler os detalhes.

### 🎮 Visão geral — jogo e monitoramento de farm

[![PokeIdle Hub Community em uso, com jogo e monitoramento de farm](imagens/farm.webp)](screenshots/hub-em-uso.png)

### 💰 Central Financeira — patrimônio e estratégia

[![Central Financeira do PokeIdle Hub Community](imagens/patrimonio.webp)](screenshots/patrimonio.png)

### 🛒 Investimentos — compras RMT

[![Histórico de compras RMT e investimentos do PokeIdle Hub Community](imagens/compras.webp)](screenshots/compras-rmt.png)

---

## ✨ Destaques da 1.2.40

- **Abrir e minimizar sem o erro de JavaScript.** Na 1.2.39, abrir e minimizar o app mostrava toda vez o diálogo de erro do processo principal — minimizar zerava o tamanho da janela e o resize caía no ramo da grade sem nenhuma célula. Agora o resize sai cedo com a janela minimizada ou com tamanho zero, e um bounds ausente nunca mais derruba o processo.

- **Botão para abrir o painel do Rotom Sniper.** Na 1.2.38 o Rotom Sniper veio ligado por padrão, mas não havia como abrir o painel dele (Cockpit) pelo Hub — e é no Cockpit que se criam as regras de snipe, os tetos de preço e a reposição. Agora o cartão do Rotom na aba EXTENSÕES tem o botão "Abrir painel do Rotom Sniper", que abre o Cockpit numa janela do Hub (1160×760, como no Chrome). O painel abre na sessão da conta C1 e edita as regras da C1 — cada conta tem as próprias regras, então o que você configurar ali vale para a C1 (não muda C2–C4). Com o Rotom desligado, o botão fica indisponível com o aviso "Ligue o Rotom Sniper para abrir o painel". A URL do painel usa o id da extensão em tempo de execução, nunca o id da loja fixado.

- **Rotom Sniper incluído e ligado por padrão.** O Hub agora inclui a extensão Rotom Sniper - Assistente PokéIdle (de terceiro, v1.5.10), ligada por padrão, integrada como o /hunt. Ela opera dentro da sessão do jogo (C1–C4) e, com o sniper automático ligado — que é o padrão da própria extensão — compra e vende no mercado e compra na loja sozinha, sem confirmação. O CRX empacotado é o público da Chrome Web Store, fixado por hash (SHA-256 29ec27fd468553ddef53497f4829e638bc9ac9c841cad393003c0b3e968dd5b2). Você pode desligá-la a qualquer momento na aba EXTENSÕES; desligada, ela não carrega em nenhuma sessão. Atenção: ela usa o seu dinheiro no jogo para comprar sozinha. A extensão não promete "auto-retorno ao Centro Pokémon": isso não existe na versão 1.5.10.

- **Resgate que se confirma sozinho — e a Kick tentando o nome do canal.** A Twitch comprou via API e o Hub se recusou a confirmar porque o id da recompensa guardado estava desatualizado — o pendente ficava preso esperando um clique. Agora a confirmação aceita chave + custo quando o id guardado não está na leitura fresca, e atualiza o id guardado para o resgatado; no próximo ciclo o Hub tenta só a confirmação, sem novo POST (um novo POST compraria duas vezes) — e a caixa explica que a compra já saiu e que o "Já resgatei" só registra. Na Kick, o POST de resgate tenta o nome do canal (slug) primeiro e só cai para o id numérico no 404 "Channel not found" — timeout nunca tenta a segunda URL, e a caixa e o histórico mostram as URLs tentadas nos dois caminhos (tick automático e abrir a loja). O pendente preso não trava mais o ciclo: curado, a máquina volta a comprar sozinha assim que o saldo cobrir de novo.

- **Pausa da Twitch corrigida e resgate com o motivo visível.** A live pausada que voltava a avançar ficava "pausada" para sempre, e o watchdog duplicava retomadas e recriava views saudáveis — agora o progresso sustentado (2 sondas) tira a live de "pausada", o watchdog roda uma execução por vez, a recriação só vale com amostra recente e sem progresso, a linha de pausa mostra quantos vídeos há na página, a sonda lenta (mais de 10 s) fica no histórico, e a view nasce mutada, com a retomada mutando antes do play() para o autoplay não travar o ciclo. No resgate, a falha da API agora vai para o histórico com o motivo exato (incluindo "sem leitura da API"), o mesmo erro repetido vira um aviso estável único, e a caixa mostra o id enviado no POST; o "Já resgatei" sem pendente explica o motivo e permite registrar um resgate manual antigo; confirmar a ativação no cartão limpa o pendente; recibo com a janela de 120 s expirada mostra "janela expirada — confirme manualmente"; o selo ★ e a preferida casam a oferta exata (base vs. 10h); e o saldo velho é rotulado no cartão.
- **Nova opção "Acumular boost" por plataforma.** Depois de um resgate, a máquina esperava o boost expirar para comprar de novo — agora cada caixa de auto-resgate tem a opção "Acumular boost", ligada por padrão: marcada, compra mesmo com o boost ativo no jogo, empilhando; desmarcada, espera o boost expirar. A opção é salva por plataforma e a caixa mostra o estado em cada caso. Na 1.2.34 o retry do resgate preparado voltou a funcionar (a trava que impede retentar o mesmo saldo sem mudança nunca tinha sido declarada, desde a 1.2.27); o "Já resgatei" agora confirma o pendente da plataforma do botão clicado; e o auto-resgate acumula — depois de um resgate confirmado, a máquina volta a comprar assim que o saldo cobrir de novo, sem esperar a ativação no jogo.
- **O retry voltou, o "Já resgatei" confirma a plataforma certa e o auto-resgate acumula.** O resgate da Kick morria com `lastStuckRetry is not defined`: a trava que impede retentar o mesmo saldo sem mudança nunca tinha sido declarada (desde a 1.2.27) — o resgate até preparava o pendente, mas o retry quebrava antes de enviar. Agora a trava existe e o retry funciona. E o "Já resgatei" ignorava o botão clicado e sempre pegava a Twitch primeiro — agora confirma o pendente da plataforma do botão, e se falhar o motivo e a hora ficam na caixa. E o auto-resgate não espera mais a ativação no jogo para comprar de novo: junta os pontos e resgata, junta de novo e resgata de novo, acumulando. Na 1.2.33 armar a base (+15% XP) nunca mira a variante de 10h — a identidade armada é chave + duração + custo em todo lugar — e o resgate da Kick verifica o saldo para confirmar se a compra saiu depois do tempo esgotado, com o motivo visível na caixa.
- **Armar a base não mira mais o de 10h, e a Kick não some em silêncio.** Na Keenzy, armar o +15% XP base (300 pontos) fazia a máquina mirar a variante de 10h (3.000 pontos): a caixa lia "Faltam 2.960 pontos" e o objetivo era o de 10h. Agora a identidade armada é a variante (chave + duração + custo) em todo lugar — formulário, armar, avaliação e lojinha — então armar a base mira a base. E o resgate da Kick, que estourava o tempo sem deixar registro, agora tem teto de 30 s, verifica o saldo para confirmar se a compra saiu (sem comprar duas vezes) e deixa o motivo e a hora visíveis na caixa. Na 1.2.32 o botão "Armado ✓" da lojinha passou a comparar pela identidade da recompensa em vez do texto do nome — antes, o registro com o nome curto ("+15% XP") nunca batia com a linha da API ("Bônus +15% XP PokeIdle") e o botão nunca virava, mesmo armado.
- **O botão "Armado ✓" agora aparece de verdade.** O armar já funcionava, mas o botão da lojinha comparava pelo texto do nome — o registro tinha "+15% XP" e a linha da API "Bônus +15% XP PokeIdle" — e nunca batia. Agora a comparação é pela identidade da recompensa, e o botão vira "Armado ✓" quando tá armado, sem vazar para as variantes. Na 1.2.31 a leitura da Kick foi corrigida (o canal vinha direto da API, sem o embrulho {"data"} — agora as 12 recompensas da Kick aparecem); o aviso de "Auto-resgate armado" (ou o erro) fica visível até a próxima ação; fechar o peek retoma o fundo na hora; e a lojinha virou grade de cartões por plataforma.

- **A Kick voltou, o armar aparece e o peek retoma sozinho.** A leitura da Kick morria na primeira chamada: o canal vinha direto da API, sem o embrulho que o parser exigia — agora as 12 recompensas do Cogu aparecem na lojinha. O aviso de "Auto-resgate armado" (ou o erro) era apagado na hora pelo refresh do próprio clique — agora fica visível até a próxima ação. E fechar o peek retoma o fundo na hora, como o Retomar, em vez de deixar a live pausada. A lojinha virou grade de cartões por plataforma — Twitch roxo, Kick verde — em vez de uma fila gigante. Na 1.2.30 o fundo da Twitch voltou para a página cheia do canal, porque assistir pelo player embutido não ganha pontos; a Central mostra "Qualidade: auto (página cheia) · conta pontos".

- **A Twitch volta a farmar pontos.** O fundo da Twitch estava no player embutido para forçar 160p — mas pela regra da Twitch, assistir pelo player incorporado em outro site não ganha Channel Points; só conta na página do canal ou no app, logado. Agora o fundo volta para a página cheia do canal, e a Central mostra "Qualidade: auto (página cheia) · conta pontos". O preço é a qualidade: na página cheia ela fica no Auto, sem 160p forçado. Na 1.2.29 o painel parou de mostrar 1.0.10 (agora lê a versão do app em execução), o POST de resgate da Kick ganhou timeout de 20 s, e a Central diz "aguardando início" ao desmutar com o fundo ainda carregando.

- **Fim do 1.0.10 no painel, timeout no resgate e Central honesta.** O painel lia a versão atual de um arquivo que o instalador nunca atualiza — agora lê a versão do app em execução, a mesma fonte do rodapé. O POST de resgate da Kick ganhou timeout de 20 s no mesmo padrão da leitura (um timeout não gasta a tentativa nem cai para o clique, para não comprar duas vezes). E ao desmutar com o fundo ainda carregando, a Central diz "Com som — aguardando início" até o primeiro PLAYING, em vez de afirmar o som antes dele sair. Na 1.2.28 a Kick "sem resposta" foi corrigida em 6 frentes: o Hub relê o saldo na hora do login dentro do Hub, cada formato de falha tem o seu motivo, o erro do fallback aparece junto com o do Bearer, a última falha mostra a hora da tentativa, o Bearer tem timeout de 20 s, e toda falha mostra o que fazer; e a sonda registra também "falha de carregamento" e "falha do player".

- **A live de fundo não picota mais.** Na 1.2.23 o estacionamento em 1 pixel fazia o player pausar e retomar sem parar — a voz saía picotada, ininteligível, e a Central piscava "Pausada". Agora a live de fundo fica estacionada em tamanho real (480×270) atrás da grade do jogo: invisível, mas com fôlego para tocar liso, sem pausar. A janelinha flutuante foi removida — o "Conferir Live" abre sempre a página cheia —, a recuperação só zera com reprodução sustentada, o embed nasce sempre mutado, e minimizar a janela não para mais o áudio.

- **A live da Twitch em segundo plano não congela mais.** Na 1.2.22 a live de fundo ficava escondida e o relógio de mídia do embed da Twitch congelava: a Central mostrava "travada" para sempre, a recuperação não destravava, e a única coisa tocando era a página do peek — fechar o peek matava o som. Agora a live de fundo fica estacionada visível (1 pixel, imperceptível) e continua tocando sozinha, sem peek, mesmo minimizada. Se travar, o Hub retoma — e se a retomada não pegar, recria a live; só o avanço do vídeo prova que voltou. E desmutar com volume zero restaura o último volume audível, em vez de ficar "Com som" e silencioso.

- **Som da Twitch em segundo plano, de verdade.** Na 1.2.22 o som só saía enquanto a página cheia estava aberta: o desmute feito no player da página cheia nunca chegava ao Hub, e fechar o peek matava o áudio. Agora o Hub aprende o desmute no ato e, ao fechar o peek, aplica ele na live de fundo — o áudio continua tocando, desmutado, mesmo com a janela fechada. Mutar de novo também continua valendo.

- **"Conferir Live" agora abre a página cheia, com chat.** Em vez da janelinha minimizada, a live abre na página oficial do canal — com chat, pontos, loja e as configurações do player, inclusive baixar a resolução. O som da Twitch foi corrigido (o desmute era adotado mas nunca aplicado, e o fim do comercial re-mutava a live), a live presa no anúncio se recupera sozinha, o saldo da Kick agora é lido de verdade (e o auto-resgate dispara na hora quando o saldo cobre o custo), e o baú da Twitch é pego sozinho pela API.

- **Recompensas lidas direto da Twitch e da Kick, com saldo real.** O Hub agora lê as recompensas e o saldo direto das APIs oficiais da Twitch e da Kick, com a sua própria sessão — sem precisar abrir o painel dentro do jogo. A live travada no "carregando" se recupera sozinha, o desmute continua valendo depois de fechar a janelinha (o áudio segue em segundo plano), e ativar o auto-resgate já liga o clique automático nas duas plataformas.

- **Conferir Live com 5 segundos e X para fechar.** A janelinha sumia depois de 2 segundos e não tinha como fechar. Agora ela fica 5 segundos, mostra o temporizador ("volta em 5s") e tem um X na própria janelinha — e fecha sozinha se ninguém clicar. Expandir para a tela cheia cancela o retorno.

### 💎 Precificador integrado

- Avaliação com ficha completa e seis IVs.
- Comparação entre duas fichas de Pokémon.
- Preço para venda rápida, preço justo e preço de espera.
- Curva de preço por nível, adicionais, vendas de referência e indicador de confiança.
- Simulação de níveis e evoluções catalogadas, incluindo Mega quando disponível.

As cotações dependem dos dados disponíveis e não garantem o valor final de venda.

### 🔎 Radar RMT e Oportunidades

Referências de mercado, tendências e histórico público compartilhado. Coins e Gemas são tratados separadamente. Anúncios com ficha incompleta ficam em revisão; estimativas parciais são identificadas e excluídas do ROI.

### 💰 Central Financeira e Minhas Vendas

Organize compras vinculadas, vendas, custos atribuídos, descontos observados, quantidades e tempo em carteira. Acompanhe lucros, prejuízos e ROI conforme os valores registrados. O Hub em si não executa transações no mercado — mas, desde a 1.2.38, inclui a extensão Rotom Sniper (de terceiro, v1.5.10), ligada por padrão, que opera dentro da sessão do jogo e pode executar compras e vendas no mercado e compras na loja sozinha quando o sniper automático está ligado. Você pode desligá-la na aba EXTENSÕES.

### 🎯 Hunt Intelligence — /hunt nativo

Compare as previsões oficiais de XP e Gold e as amostras de farm por conta. Consulte o ranking das hunts nos dados lidos do mapa e a simulação local de um encontro PvE com dados da ficha. Previsões, simulação e medições observadas ficam separadas. A cobertura depende das regiões consultadas; a simulação não representa uma sessão inteira de farm.

### 🌙 Relatório Noturno

Acompanhe as taxas observadas, a cobertura das amostras, estimativas, avisos registrados e dados ausentes.

### 🎥 Central Twitch & Kick

Organize canais, acesse páginas oficiais de transmissão e chat, acompanhe recompensas e consulte o prazo dos bônus observado no PokeIdle.

- Loja oficial integrada à sessão de streaming.
- Acompanhamento de recompensas, prioridades e reserva de pontos.
- Leitura local no Windows de um número copiado ou de um recorte colado, com conferência antes de salvar.
- Confirmação da ativação quando o prazo observado no jogo corresponde a um recebimento registrado.
- Troca opcional de canais usando status oficial, quando disponível, com lógica testada em simulação.
- Recompensa preferida por canal (+15% XP etc.): o Hub lê as recompensas do painel do jogo mesmo com ele fechado e avisa quando a preferida fica pronta.
- Auto-resgate duplo: dois painéis separados, um da Twitch e um da Kick — 1 bônus por plataforma, resgatado sempre no automático. Cada painel tem seu canal, sua recompensa preferida, sua reserva e seu limite diário. Com o clique automático ativado (opt-in, desligado por padrão), o Hub clica em 2 passos — recompensa, depois confirmar — só na loja oficial e só quando a recompensa está pronta. As recompensas lidas no painel do jogo agora aparecem no seletor — custo com sufixo, custo vazio e ícone sem tipo não apagam mais a recompensa — e o +15% usa o custo padrão de 300 pontos na Twitch e 200 pontos na Kick, sempre rotulado como padrão. As lives iniciam sozinhas em segundo plano com canal selecionado, ficam rodando minimizadas e retomam sozinhas se pausarem; desmutar funciona, com slider de volume por plataforma; qualidade 160p na Twitch via embed oficial (na Kick não há rota oficial). Abrir a live, abrir a loja ou clicar em "Ver recompensas" já lista as recompensas do canal aberto, com auto-resgate em 1 clique por recompensa — o saldo é opcional, sem saldo o resgate dispara quando o boost anterior expira. Na 1.2.35 a lista de recompensas virou uma lojinha: todas as recompensas lidas aparecem, da mais barata para a mais cara, cada uma com o selo da plataforma (roxo na Twitch, verde na Kick), o nome do canal, o custo e o botão de ativar o auto-resgate; e quando não há nada para ler o Hub diz o motivo de verdade por conta, em vez de ficar em "aguardando". O botão de mudo agora mostra o estado atual — "Com som" quando está saindo som, "Mudo" quando está mudo — e o controle de volume começa com som no painel, só a live começa muda; subir o volume tira o som. Na 1.2.35 o Hub lê as recompensas sozinho a cada 5 s, sem clicar em nada: quando os dois painéis estavam no jogo, a Twitch vencia e a Kick nunca chegava na lista — agora os dois painéis são lidos, e a Central mostra por conta o que a leitura viu, com a última leitura válida e o horário. E o "Conferir Live" não recarrega mais a live: só mostra a live que já está rodando, sem parar os pontos.

**Importante:** a consulta automática do saldo do espectador continua indisponível — o saldo é informado por você na Central. O catálogo depende de autorização do criador. A troca de canais ainda precisa de validação com lives reais.

Radar RMT e Farm Twitch & Kick começam desativados em perfis novos.

### 🧩 Extensões

A aba Extensões substitui os antigos Plugins C1–C4. O /hunt vem embutido e pronto para usar, e você pode adicionar suas próprias extensões por pasta, arquivo .crx ou pela Chrome Web Store. Extensões de terceiros rodam isoladas, sem acesso às sessões, cookies ou contas do jogo — exceto o Rotom Sniper (v1.5.10), incluído no Hub e ligado por padrão: ele precisa operar dentro da sessão do jogo para funcionar e pode comprar e vender no mercado e comprar na loja sozinho quando o sniper automático está ligado (o padrão da própria extensão é ligado). Ele pode ser desligado na aba EXTENSÕES, mas não removido. O painel dele (Cockpit) — onde se criam as regras de snipe, os tetos de preço e a reposição — abre pelo botão "Abrir painel do Rotom Sniper" no cartão da aba EXTENSÕES; o painel edita as regras da conta C1 (cada conta tem as próprias regras).

### 🖥️ Grade 2x2 — ver as 4 juntas

Veja as quatro contas ao mesmo tempo numa grade 2x2, com zoom de ajuste para o jogo inteiro caber em cada célula. O farm continua em todas as contas e voltar para uma conta é um clique.

### ⚡ Desempenho

O cartão Desempenho, em Configurações, mostra CPU e RAM reais do Hub no modo normal e no modo leve. O Farm ao Vivo fica sempre no ciclo de 5 s, mesmo no modo leve, o gráfico não some mais no Modo leve (histórico salvo a cada 45 s) e o XP/h mantém o último valor conhecido quando a leitura atrasa, e a janela abre centralizada na tela. Na 1.2.35 o gráfico do Farm ao Vivo voltou a mostrar as 4 contas com farm ativo: a taxa de XP de cada conta não some mais quando as leituras chegam espaçadas. O cartão também mostra o estado da economia de bateria do jogo quando o controle está visível no jogo — se não houver controle visível, mostra "não detectada".

### 🔄 Painel de atualização visível

O painel de atualização agora aparece na frente do jogo, com progresso real, verificação de assinatura e as notas da versão. A atualização continua sendo aplicada na próxima abertura normal do aplicativo.

## 📥 Instalação — Windows 10/11 x64

1. [Baixe o ZIP da versão 1.2.40](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.2.40/PokeIdle_Hub_Community_1.2.40.zip) — já é a versão atual.
2. Confira o [SHA-256 oficial](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.2.40/SHA256_1.2.40.txt).
3. Clique com o botão direito no ZIP e escolha **Extrair Tudo**. Mantenha os arquivos juntos em uma pasta permanente.
4. Abra **PokeIdle Hub Community.exe**. O Electron está incluído.
5. Entre nas suas próprias contas em C1–C4, respeitando as regras do jogo.

O ZIP já é a versão atual (1.2.40). Quem já tem o Hub instalado atualiza pelo próprio Hub, sem baixar o ZIP de novo.

## Atualização e restauração da versão anterior

Em versões compatíveis, abra **Verificar atualizações**, confirme o download assinado e continue utilizando o Hub. A 1.2.40 será ativada na próxima abertura normal do aplicativo.

O atualizador verifica a assinatura Ed25519 e os hashes do pacote e dos arquivos. O perfil e as sessões C1–C4 ficam em `%APPDATA%\PokeIdleHubCommunity`.

Para voltar, use **Verificar atualizações → Restaurar versão anterior** e abra o Hub normalmente quando for conveniente.

[📋 Manifesto assinado](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.2.40/manifest-1.2.40.json) · [🔐 SHA-256](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.2.40/SHA256_1.2.40.txt) · [↩️ Guia de rollback](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.2.40/ROLLBACK_1.2.40.md) · [📖 Notas completas](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.2.40/NOTAS_1.2.40.md)

## 🔒 Segurança e transparência

- A assinatura Ed25519 protege o canal de atualização. O executável portátil não possui assinatura Authenticode própria.
- Confira a origem e os hashes antes de instalar. Não desative as proteções do Windows para forçar a execução.
- O ZIP e o bundle foram verificados em ambiente isolado.
- A homologação prolongada com contas autenticadas e a medição de GPU e rede sob carga real ainda estão pendentes. O perfil pessoal e o farm em execução ficaram fora dos testes.
- Não compartilhe cookies, senhas, dados pessoais ou a pasta do perfil.

## Perguntas frequentes

**Preciso usar as quatro contas?** Você pode começar pela C1 e abrir as demais conforme precisar. Cada sessão tem seu próprio login.

**Qual hunt rende mais?** Compare janelas de duração semelhante e confira os bônus de cada conta. O [guia de farm](https://gabrielgiovaninettiyankauskas-lab.github.io/pokeidle-hub-community/guias/farm-hunts/) traz um exemplo de cálculo de XP/h e explica como ler períodos sem amostra.

**Como saber se lucrei numa venda?** Vincule a compra à venda em Minhas Vendas e confira custo, quantidade, taxas e moeda. Veja o [exemplo de lucro e ROI](https://gabrielgiovaninettiyankauskas-lab.github.io/pokeidle-hub-community/guias/precificador-mercado/).

**Preciso fechar o jogo para baixar uma atualização?** Nas versões compatíveis, você pode baixar o pacote enquanto joga. O Hub aplica a atualização na próxima abertura normal.

**Preciso instalar o Electron?** Ele já acompanha o ZIP. Se a primeira abertura falhar, confira a arquitetura do Windows, o SHA-256 e a extração de todos os arquivos. Veja o [guia de instalação e contas](https://gabrielgiovaninettiyankauskas-lab.github.io/pokeidle-hub-community/guias/multi-account/).

**O Hub resgata recompensas da Twitch ou da Kick sozinho?** Na 1.2.40 o auto-resgate é duplo e assistido: dois painéis separados, um da Twitch e um da Kick, 1 bônus por plataforma, sempre no automático. Cada painel tem seu canal, sua recompensa preferida, sua reserva e seu limite diário; o Hub prepara o resgate quando a recompensa preferida fica pronta (o boost anterior expirou ou o saldo cobre custo + reserva) e, ao ativar o auto-resgate, o clique automático já vem ligado e clica em 2 passos — recompensa, depois confirmar — na loja oficial (dá para desligar o clique depois, se preferir só o aviso). As recompensas lidas no painel do jogo agora aparecem no seletor, e o +15% usa o custo padrão de 300 pontos na Twitch e 200 pontos na Kick. As lives iniciam sozinhas em segundo plano com canal selecionado, ficam rodando minimizadas e retomam sozinhas se pausarem. A confirmação só vale após a ativação observada no jogo. O saldo agora é lido direto das APIs da Twitch e da Kick e aparece na Central por canal. O catálogo oficial depende de autorização do criador. Na 1.2.36, a falha da API vai para o histórico com o motivo exato e o "Já resgatei" sem pendente permite registrar um resgate manual antigo; o Hub lê as recompensas direto das APIs oficiais da Twitch e da Kick, com a sua própria sessão, sem precisar abrir o painel no jogo — o painel continua como segunda fonte —, o saldo da Kick é lido dentro da própria live, o baú da Twitch é pego sozinho, e o "Conferir Live" abre a página oficial do canal com chat sem recarregar a live de fundo. Na 1.2.40, se a API resgatar e a confirmação no Hub falhar, o Hub tenta só a confirmação no próximo ciclo, sem novo POST; na Kick, o resgate tenta o nome do canal primeiro e o id numérico só no 404 — e a caixa e o histórico mostram as URLs tentadas.

## Suporte e comunidade

Para relatar um erro, informe a versão do Hub e o que apareceu na tela. Remova nomes de conta e dados pessoais das capturas. Se o Hub ajudou no seu farm, você pode marcar o repositório com uma estrela.

[⭐ Ver projeto](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community) · [🐛 Reportar um problema](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/issues) · [☕ Apoiar voluntariamente](https://livepix.gg/gabrielgiovaninetti)

O aplicativo é gratuito. Apoiar é opcional.

## 🤝 Créditos

- [Brião Tools](https://github.com/briaoAle/tools) — componentes MIT do precificador. [Precificador original](https://briaoale.github.io/tools/precificador-pokemon/).
- [Idleterino](https://github.com/ViinniSantoos/idleterino/tree/d1f641a33493dc96c699b18a56302ea421951470) — componentes MIT da janela de chat.

Projeto independente da comunidade, sem afiliação oficial ao PokeIdle, à Twitch ou à Kick.

---

[English documentation](README.en.md)
