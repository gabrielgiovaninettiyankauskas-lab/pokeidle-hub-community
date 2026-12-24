# PokeIdle Hub Community

Compare o farm de até quatro contas, acompanhe suas hunts e organize compras e vendas em uma janela. O Hub é gratuito e portátil.

**Já usa a 1.2.40?** Abra **Verificar atualizações**, aguarde a versão **1.3.0** e clique em **Baixar e preparar**. Confirme **Baixar atualização** na janela do instalador. Você pode continuar jogando e abrir o Hub de novo quando terminar. A versão muda na próxima abertura normal.

**Primeira instalação** · [Baixar ZIP para Windows 10/11 x64](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.0/PokeIdle_Hub_Community_1.3.0.zip) · [SHA-256](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.0/SHA256_1.3.0.txt) · [Como voltar à versão anterior](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.0/ROLLBACK_1.3.0.md)

[Notas da versão](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/tag/v1.3.0) · [Site e guias](https://gabrielgiovaninettiyankauskas-lab.github.io/pokeidle-hub-community/) · [English](README.en.md) · [Manifesto assinado](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.3.0/manifest-1.3.0.json)

![Central de decisões da 1.3.0 com dados simulados](imagens/painel-1-3-0.png)

*Central de decisões da 1.3.0 com dados simulados*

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

[Teste de atualização e restauração no Windows](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/actions/runs/51634163929)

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
| 🔄 **Atualizador** | Verificar atualizações assinadas do canal estável. |
| 🧩 **Extensões** | Instalar e gerenciar extensões, com o /hunt embutido e pronto para usar. |
| 🖥️ **Grade 2x2** | Ver as quatro contas juntas, com zoom de ajuste. |
| ⚡ **Desempenho** | Acompanhar CPU e RAM reais do Hub por modo. |

---

## Telas do visual clássico

Selecione uma captura para abrir a imagem original e ler os detalhes.

### 🎮 Visão geral — jogo e monitoramento de farm

[![PokeIdle Hub Community em uso, com jogo e monitoramento de farm](imagens/farm.webp)](screenshots/hub-em-uso.png)

### 💰 Central Financeira — patrimônio e estratégia

[![Central Financeira do PokeIdle Hub Community](imagens/patrimonio.webp)](screenshots/patrimonio.png)

### 🛒 Investimentos — compras RMT

[![Histórico de compras RMT e investimentos do PokeIdle Hub Community](imagens/compras.webp)](screenshots/compras-rmt.png)

---

## Perguntas frequentes

**Posso começar com uma conta?** Abra a C1. As outras três são opcionais. Veja o [guia de contas](https://gabrielgiovaninettiyankauskas-lab.github.io/pokeidle-hub-community/guias/multi-account/).

**Como comparar hunts?** Use períodos de duração semelhante e confira os bônus de cada conta. O [guia de farm](https://gabrielgiovaninettiyankauskas-lab.github.io/pokeidle-hub-community/guias/farm-hunts/) explica as lacunas no gráfico e como calcular XP/h. Para avaliar uma venda, consulte o [exemplo de lucro e ROI](https://gabrielgiovaninettiyankauskas-lab.github.io/pokeidle-hub-community/guias/precificador-mercado/).

**E as recompensas?** Twitch e Kick têm configurações separadas. Ao ativar o auto-resgate, confira o clique automático, a recompensa, a reserva e o limite diário de cada canal. O resultado depende do serviço e da confirmação no jogo.

**Onde encontro as versões anteriores?** Veja o [histórico até a 1.2.40](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/blob/23981852400c37ec0ef43cbbc799298d9903ae3e/README.md), o [guia de restauração do canal estável](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.2.40/ROLLBACK_1.2.40.md) e [todas as versões](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases).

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
