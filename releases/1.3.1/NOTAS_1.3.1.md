**Já usa a 1.3.0?** Abra **Verificar atualizações**, aguarde a versão **1.3.1** e clique em **Baixar e preparar agora**. Confirme **Baixar atualização** na janela do instalador. Você pode continuar jogando e abrir o Hub de novo quando terminar. A versão muda na próxima abertura normal.

**Primeira instalação** · [Baixar ZIP para Windows 10/11 x64](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.1/PokeIdle_Hub_Community_1.3.1.zip) · [SHA-256](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.1/SHA256_1.3.1.txt) · [Como voltar à versão anterior](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.1/ROLLBACK_1.3.1.md)

## O que mudou na 1.3.1

- **Estatísticas opcionais.** Na primeira abertura, o Hub explica como a contagem ajuda a decidir quais versões precisam de suporte. **Permitir envio** inicia a participação. **Agora não** ou Esc mantém o envio desligado. A atualização respeita a escolha anterior. Use **Ctrl+Shift+F9** para conferir sua preferência, manter o envio ativo, desativá-lo ou apagar o histórico.
- **Farm e gráfico.** O painel descarta leituras vencidas e indica quando o Gold vem de um registro parcial. A barra lateral evita redesenhar o gráfico quando ele está oculto e atualiza ao reaparecer.
- **Proteção dos registros.** Se o Hub não conseguir ler o arquivo financeiro, ele preserva o original e mostra um aviso. Ao fechar, tenta salvar cada conjunto de dados mesmo quando outro falha.
- **Atualizações e janelas.** Uma nova consulta limpa a versão anterior da tela. Antes de reiniciar, o Hub confere se a atualização ainda está pendente. Minimizar a janela preserva o último tamanho válido.

Com sua autorização, a cada dois minutos o Hub envia um código aleatório do perfil e a versão enquanto estiver aberto, inclusive minimizado. O serviço registra o horário e mantém até 90 dias de histórico diário. As estatísticas não incluem senhas, contas ou dados do jogo. A participação não altera o farm.

## Como usar no Windows 10 ou 11 de 64 bits

1. Baixe o ZIP completo e confira o SHA-256. Escolha **Extrair Tudo** e use uma pasta nova. Guarde a versão anterior.
2. Feche o Hub antigo quando puder encerrar a sessão. As cópias compartilham o perfil local. Para preservar o estado atual, faça uma cópia de `%APPDATA%\PokeIdleHubCommunity` com o aplicativo fechado.
3. Abra **PokeIdle Hub Community.exe** na nova pasta. Confira **Extensões** antes de jogar. A extensão Rotom Sniper vem ligada por padrão e pode fazer compras e vendas no jogo com o modo automático ativo. Desative-a se preferir.
4. Use **Farm ao vivo → Comparar contas**. Veja o [guia de restauração](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.1/ROLLBACK_1.3.1.md) para voltar à versão anterior.


O executável portátil não tem assinatura Authenticode própria. Mantenha as proteções do Windows ativadas.

[Testes no Windows](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/actions/runs/51672135717) com perfil isolado e dados simulados cobriram a inicialização, a grade, a barra lateral, a comparação e a restauração da janela. O layout foi testado de 900 × 650 a 2560 × 1440. O uso prolongado com contas reais ainda precisa ser validado.

---

**Already using 1.3.0?** Choose **Verificar atualizações**, wait for **1.3.1**, select **Baixar e preparar agora** and confirm **Baixar atualização**. The update applies next time you open the Hub.

**New installation** · [Download Windows 10/11 x64 ZIP](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.1/PokeIdle_Hub_Community_1.3.1.zip) · [SHA-256](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.1/SHA256_1.3.1.txt) · [Rollback](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.1/ROLLBACK_1.3.1.md)

## What's new in 1.3.1

- **Optional reporting.** The first prompt explains how usage counts guide support. Choose **Permitir envio** to participate. **Agora não** or Esc keeps reporting off. Existing preferences are preserved. Press **Ctrl+Shift+F9** to review, disable or request deletion.
- **Farm readings.** The dashboard drops expired values and labels partial gold readings. Hidden charts skip unnecessary redraws and refresh when shown.
- **Financial records.** The Hub preserves an unreadable finance file and displays a warning. When closing, it tries to save each dataset independently.
- **Updates and windows.** A new check clears the prior version result. Restart requires a matching pending update. Minimizing preserves the last valid window size.

If enabled, the Hub sends a random profile ID and app version every two minutes while open, including when minimized. The service records the time and keeps up to 90 days of daily history. Reporting excludes passwords, accounts and game data.

## Windows 10 or 11, 64-bit

1. Download the full ZIP, check its SHA-256 and use **Extract All** in a new folder. Keep the old copy.
2. Close the previous Hub when you can end your session. Both copies share the same profile. To preserve your current state, back up `%APPDATA%\PokeIdleHubCommunity` while the Hub is closed.
3. Run **PokeIdle Hub Community.exe** from the new folder. Check **Extensões** before playing. Rotom Sniper is enabled by default and can buy and sell in-game items automatically when automation is active. Disable the extension if you prefer.
4. Select **Farm ao vivo → Comparar contas**. See [rollback instructions](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.1/ROLLBACK_1.3.1.md) to return to an older version.


The portable executable has no project Authenticode signature. Keep Windows protections enabled.

[Windows tests](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/actions/runs/51672135717) covered startup, grid, sidebar, comparison and window restoration using an isolated profile and simulated data. Layouts were tested from 900 × 650 to 2560 × 1440. Extended use with signed-in accounts still needs validation.
