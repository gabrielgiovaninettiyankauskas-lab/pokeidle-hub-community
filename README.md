# PokeIdle Hub Community

Aplicativo gratuito para Windows 10 e 11 de 64 bits. Abra até quatro contas de PokeIdle em uma janela, acompanhe XP/h e Gold/h por sessão e compare o resultado de cada hunt. Na Central Financeira, você pode vincular compras e vendas e conferir quanto ganhou ou perdeu.

**[Baixar a versão 1.1.3 para Windows](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.1.3/PokeIdle_Hub_Community_1.1.3.zip)** · [Notas da versão](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/tag/v1.1.3) · [Site e guias em português](https://gabrielgiovaninettiyankauskas-lab.github.io/pokeidle-hub-community/) · [English documentation](README.en.md)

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

## ✨ Destaques da 1.1.3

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

Organize compras vinculadas, vendas, custos atribuídos, descontos observados, quantidades e tempo em carteira. Acompanhe lucros, prejuízos e ROI conforme os valores registrados. O Hub não executa transações no mercado.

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

**Importante:** consulta automática do saldo do espectador, resgate automático e renovação automática estão indisponíveis na 1.1.3. O catálogo depende de autorização do criador. A troca de canais ainda precisa de validação com lives reais.

Radar RMT e Farm Twitch & Kick começam desativados em perfis novos.

## 📥 Instalação — Windows 10/11 x64

1. [Baixe o ZIP da versão 1.1.3](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.1.3/PokeIdle_Hub_Community_1.1.3.zip).
2. Confira o [SHA-256 oficial](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.1.3/SHA256_1.1.3.txt).
3. Clique com o botão direito no ZIP e escolha **Extrair Tudo**. Mantenha os arquivos juntos em uma pasta permanente.
4. Abra **PokeIdle Hub Community.exe**. O Electron está incluído.
5. Entre nas suas próprias contas em C1–C4, respeitando as regras do jogo.

## Atualização e restauração da versão anterior

Em versões compatíveis, abra **Verificar atualizações**, confirme o download assinado e continue utilizando o Hub. A 1.1.3 será ativada na próxima abertura normal do aplicativo.

O atualizador verifica a assinatura Ed25519 e os hashes do pacote e dos arquivos. O perfil e as sessões C1–C4 ficam em `%APPDATA%\PokeIdleHubCommunity`.

Para voltar, use **Verificar atualizações → Restaurar versão anterior** e abra o Hub normalmente quando for conveniente.

[📋 Manifesto assinado](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.1.3/manifest-1.1.3.json) · [🔐 SHA-256](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.1.3/SHA256_1.1.3.txt) · [↩️ Guia de rollback](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.1.3/ROLLBACK_1.1.3.md) · [📖 Notas completas](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.1.3/NOTAS_1.1.3.md)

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
