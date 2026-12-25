## PokeIdle Hub Community 1.3.3 · Português

**Já usa a 1.3.2?** Abra **Verificar atualizações**, aguarde a versão **1.3.3** e clique em **Baixar e preparar agora**. Confirme **Baixar atualização** na janela do instalador. Você pode continuar jogando e abrir o Hub de novo quando terminar. A versão muda na próxima abertura normal.

**Primeira instalação** · [Baixar ZIP para Windows 10/11 x64](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.3/PokeIdle_Hub_Community_1.3.3.zip) · [SHA-256](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.3/SHA256_1.3.3.txt) · [Como voltar à versão anterior](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.3/ROLLBACK_1.3.3.md)

## O que mudou na 1.3.3

- **Janela principal.** O Hub confere a janela e a página de origem antes de executar comandos da interface.
- **Barra das lives.** A barra mostra a contagem regressiva e só pode enviar o comando de fechar a visualização.
- **Páginas locais.** As telas do Hub restringem conteúdo incorporado e redirecionamentos. O jogo e os players continuam em suas próprias janelas internas.

Por padrão, o Hub envia um sinal vazio a cada 2 minutos enquanto está aberto, mesmo minimizado, para estimar as sessões online. Quem recusou continua fora. Desative em Configurações ou use Ctrl+Shift+F9.

O contador básico soma sinais dos últimos 2 minutos. Ele não recebe código do aparelho nem versão. Uma sessão pode ter até quatro contas. Atrasos e reinícios podem afetar a estimativa. Quem autorizou o histórico continua enviando, no lugar do sinal vazio, um código aleatório e a versão. O serviço guarda registros diários por até 90 dias. A conexão processa o IP, mas o banco de estatísticas não registra IPs, senhas, cookies ou dados do jogo. Em Configurações, desmarque o histórico para usar só a contagem, desligue a participação ou selecione “Desativar e apagar histórico” e confirme com a internet conectada.

## Como usar no Windows 10 ou 11 de 64 bits

1. Baixe o ZIP completo e confira o SHA-256. Escolha **Extrair Tudo** e use uma pasta nova. Guarde a versão anterior.
2. Feche o Hub antigo quando puder encerrar a sessão. As cópias compartilham o perfil local. Para preservar o estado atual, faça uma cópia de `%APPDATA%\PokeIdleHubCommunity` com o aplicativo fechado.
3. Abra **PokeIdle Hub Community.exe** na nova pasta. Confira **Extensões** antes de jogar. A extensão Rotom Sniper vem ligada por padrão e pode fazer compras e vendas no jogo com o modo automático ativo. Desative-a se preferir.
4. Use **Farm ao vivo → Comparar contas**. Veja o [guia de restauração](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.3/ROLLBACK_1.3.3.md) para voltar à versão anterior.

O executável portátil não tem assinatura Authenticode própria. Mantenha as proteções do Windows ativadas.

[Testes no Windows](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/actions/runs/51802703231) com perfil isolado e dados simulados cobriram a inicialização, a grade, a barra lateral, a comparação, a barra das lives e a volta à 1.3.2. O layout foi testado de 900 × 650 a 2560 × 1440. O uso prolongado com contas reais ainda precisa ser validado.

---

## PokeIdle Hub Community 1.3.3 · English

**Already using 1.3.2?** Choose **Verificar atualizações**, wait for **1.3.3**, select **Baixar e preparar agora** and confirm **Baixar atualização**. The update applies next time you open the Hub.

**New installation** · [Download Windows 10/11 x64 ZIP](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.3/PokeIdle_Hub_Community_1.3.3.zip) · [SHA-256](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.3/SHA256_1.3.3.txt) · [Rollback](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.3/ROLLBACK_1.3.3.md)

## What's new in 1.3.3

- **Main window.** The Hub checks the sending window and document before processing interface commands.
- **Stream toolbar.** The toolbar displays the countdown and can only send the command to close the preview.
- **Local pages.** Hub screens restrict embedded content and redirects. Games and stream players still run in their own views.

By default the Hub sends an empty signal every 2 minutes while open, even when minimized, to estimate online sessions. Earlier opt-outs stay off. Disable in Configurações or press Ctrl+Shift+F9.

The basic counter adds signals over the last 2 minutes without a device ID or app version. Each session can run up to four accounts. Delays and restarts can affect estimates. If you approved history, a random profile ID and the version are still sent instead of the empty signal. Daily records last up to 90 days. The connection processes your IP, but the statistics database does not store IP addresses, passwords, cookies or game data. In Configurações, uncheck history for count-only mode, opt out completely, or select “Desativar e apagar histórico” and confirm while online.

## Windows 10 or 11, 64-bit

1. Download the full ZIP, check its SHA-256 and use **Extract All** in a new folder. Keep the old copy.
2. Close the previous Hub when you can end your session. Both copies share the same profile. To preserve your current state, back up `%APPDATA%\PokeIdleHubCommunity` while the Hub is closed.
3. Run **PokeIdle Hub Community.exe** from the new folder. Check **Extensões** before playing. Rotom Sniper is enabled by default and can buy and sell in-game items automatically when automation is active. Disable the extension if you prefer.
4. Select **Farm ao vivo → Comparar contas**. See [rollback instructions](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.3/ROLLBACK_1.3.3.md) to return to an older version.

The portable executable has no project Authenticode signature. Keep Windows protections enabled.

[Windows tests](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/actions/runs/51802703231) covered startup, grid, sidebar, comparison, the stream toolbar and rollback to 1.3.2 using an isolated profile and simulated data. Layouts were tested from 900 × 650 to 2560 × 1440. Extended use with signed-in accounts still needs validation.
