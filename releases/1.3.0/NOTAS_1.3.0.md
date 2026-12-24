**Já usa a 1.2.40?** Abra **Verificar atualizações**, aguarde a versão **1.3.0** e clique em **Baixar e preparar**. Confirme **Baixar atualização** na janela do instalador. Você pode continuar jogando e abrir o Hub de novo quando terminar. A versão muda na próxima abertura normal.

**Primeira instalação** · [Baixar ZIP para Windows 10/11 x64](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.0/PokeIdle_Hub_Community_1.3.0.zip) · [SHA-256](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.0/SHA256_1.3.0.txt) · [Como voltar à versão anterior](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.0/ROLLBACK_1.3.0.md)

## O que mudou na 1.3.0

- **Comparar contas** abre a Central de decisões com um gráfico para C1–C4. Escolha XP de Pokémon, XP de treinador, Gold, lucro ou abates por hora. Os períodos vão de 5 minutos a 24 horas e dependem das amostras da sessão.
- **Farm ao vivo** reúne o resultado recente e as leituras de cada conta na lateral. O painel financeiro ganhou uma organização visual nova. A grade 2×2 e o recolhimento da barra lateral continuam disponíveis.
- **Visual clássico** fica em Configurações. A troca é imediata e o Hub salva a preferência neste computador. Corrigimos também a abertura da comparação após minimizar e restaurar a janela.
- **Estatísticas de uso** são opcionais. O Hub preserva a escolha feita na 1.2.41 e começa com o envio desligado em novos perfis. Com sua autorização, o Hub envia um identificador aleatório do perfil e a versão a cada dois minutos enquanto estiver aberto, inclusive minimizado. Os dados de farm ficam no computador. Use **Ctrl+Shift+F9** para consultar, desativar ou solicitar a exclusão do histórico.
- No painel de atualização, **Canal estável** identifica a versão publicada, inclusive quando ela coincide com a instalada.

## Como usar no Windows 10 ou 11 de 64 bits

1. Baixe o ZIP completo e confira o SHA-256. Escolha **Extrair Tudo** e use uma pasta nova. Guarde a versão anterior.
2. Feche o Hub antigo quando puder encerrar a sessão. As cópias compartilham o perfil local. Para preservar o estado atual, faça uma cópia de `%APPDATA%\PokeIdleHubCommunity` com o aplicativo fechado.
3. Abra **PokeIdle Hub Community.exe** na nova pasta. Confira **Extensões** antes de jogar. A extensão Rotom Sniper vem ligada por padrão e pode fazer compras e vendas no jogo com o modo automático ativo. Desative-a se preferir.
4. Use **Farm ao vivo → Comparar contas**. Veja o [guia de restauração](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.0/ROLLBACK_1.3.0.md) para voltar à versão anterior.

Se você usa a prévia 1.3.0, o número de versão é o mesmo. Para usar o pacote oficial, extraia o ZIP em uma pasta nova e abra essa cópia com a prévia fechada. O perfil é compartilhado.

O executável portátil não tem assinatura Authenticode própria. Mantenha as proteções do Windows ativadas.

[Testes no Windows](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/actions/runs/51621978565) com perfil isolado e dados simulados cobriram a inicialização, a grade, a barra lateral, a comparação e a restauração da janela. O layout foi testado de 900 × 650 a 2560 × 1440. O uso prolongado com contas reais ainda precisa ser validado.

---

**Already using 1.2.40?** Choose **Verificar atualizações**, wait for **1.3.0**, select **Baixar e preparar** and confirm **Baixar atualização**. The update applies next time you open the Hub.

**New installation** · [Download Windows 10/11 x64 ZIP](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.0/PokeIdle_Hub_Community_1.3.0.zip) · [SHA-256](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.0/SHA256_1.3.0.txt) · [Rollback](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.0/ROLLBACK_1.3.0.md)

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
