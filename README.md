# PokeIdle Hub Community

Aplicativo gratuito e independente para Windows 10/11 x64. Reúne até quatro sessões do PokeIdle, monitor de farm, Central Financeira e ferramentas opcionais de análise.

![Versão 1.1.3](https://img.shields.io/badge/Vers%C3%A3o-1.1.3-blue?style=flat-square)
![Windows](https://img.shields.io/badge/Windows-10%20%2F%2011-blue?style=flat-square)
[![Baixar versão 1.1.3](https://img.shields.io/badge/BAIXAR-V1.1.3-success?style=for-the-badge&logo=windows)](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.1.3/PokeIdle_Hub_Community_1.1.3.zip)

[Release e notas](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/tag/v1.1.3) · [SHA-256](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.1.3/SHA256_1.1.3.txt) · [Manifesto assinado](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.1.3/manifest-1.1.3.json) · [Versões anteriores](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases)

## Atualizar pelo Hub

Em versões compatíveis, abra **Verificar atualizações** e confirme o download assinado. Continue usando o Hub até uma parada normal. A 1.1.3 será ativada na próxima abertura. O atualizador verifica a assinatura Ed25519 e os hashes do pacote e dos arquivos. Para voltar, use **Verificar atualizações → Restaurar versão anterior** e abra o Hub normalmente quando puder. O perfil e as sessões C1–C4 ficam em `%APPDATA%\PokeIdleHubCommunity`.

Para uma primeira instalação, confira o SHA-256 do ZIP, extraia o conteúdo e abra **PokeIdle Hub Community.exe**. O Electron está incluído. A assinatura Ed25519 se aplica ao canal de atualização. O executável tem distribuição portátil sem assinatura Authenticode própria.

## Recursos e limites da 1.1.3

- O Radar RMT e a central **Farm Twitch & Kick** começam desativados em perfis novos. O Radar separa Coins de Gemas e identifica estimativas parciais. O precificador local do Brião aceita os seis IVs e exibe cotações, referências de venda e simulações conforme os dados disponíveis.
- **Minhas Vendas** calcula resultado a partir de compras vinculadas e valores registrados. O Relatório Noturno mostra as taxas observadas e a cobertura das amostras. O Hub não executa transações no mercado.
- O **/hunt** compara amostras por conta e previsões exibidas no mapa oficial. A cobertura depende das regiões consultadas. A simulação local usa dados de ficha e regras documentadas para um encontro. As previsões do mapa e as medições de farm aparecem separadas.
- As páginas e o login de streaming são oficiais. O catálogo depende de autorização do criador. **Consulta automática de saldo do espectador, resgate automático e renovação automática estão indisponíveis nesta versão.** Um número copiado ou um recorte colado no campo de pontos pode ser lido localmente no Windows. Você confirma o valor antes de salvar. A confirmação de ativação usa o prazo observado no PokeIdle quando corresponde a um recebimento registrado.
- A troca opcional de canais usa status oficial quando disponível e foi exercitada com respostas simuladas. A homologação prolongada com contas autenticadas e a medição de GPU e rede sob carga real continuam pendentes. O perfil pessoal e o farm em execução ficaram fora dos testes.

## Créditos e suporte

Componentes do [Brião Tools](https://github.com/briaoAle/tools) e da janela de chat do [Idleterino](https://github.com/ViinniSantoos/idleterino/tree/d1f641a33493dc96c699b18a56302ea421951470) são usados sob licença MIT. O Hub é um projeto de comunidade sem afiliação oficial ao PokeIdle. Relate problemas em [Issues](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/issues), sem incluir cookies, senhas ou dados pessoais.

## English

PokeIdle Hub Community 1.1.3 is a free unofficial Windows 10/11 x64 companion with four separate game sessions, farm monitoring, a local calculator, market analysis and sales tracking.

Use **Check for updates** in a compatible version and accept the signed download. The update applies the next time you open the Hub normally. For a fresh install, verify the ZIP checksum, extract it and start **PokeIdle Hub Community.exe**. The release includes rollback instructions. The updater uses Ed25519 signatures. The portable executable has no separate Authenticode signature.

Radar and stream tools are opt-in in new profiles. Automatic viewer balance lookup, reward redemption and bonus renewal are unavailable in this release. You can review and save points read locally from pasted text or a cropped image on Windows. The hunt panel labels official forecasts and observed measurements separately. Stream switching was tested with simulated status responses. Long-running testing with authenticated accounts and live GPU/network measurements remain pending.
