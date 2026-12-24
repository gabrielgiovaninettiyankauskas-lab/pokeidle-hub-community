# Estatísticas de uso opcionais · Prévia 1.2.41

Prévia para testes em Windows 10 e 11 x64, baseada na [versão 1.2.40](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/tag/v1.2.40). O canal estável permanece na versão anterior. Esta prévia ainda não tem assinatura de produção.

## Como testar no Windows

1. Baixe o [ZIP completo da versão 1.2.40](https://github.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/releases/download/v1.2.40/PokeIdle_Hub_Community_1.2.40.zip) e extraia em **uma pasta nova**. Mantenha a cópia atual intacta.
2. Baixe [Hub_1.2.41_previa_somente_atualizacao.zip](https://raw.githubusercontent.com/gabrielgiovaninettiyankauskas-lab/pokeidle-hub-community/previa-1.2.41-estatisticas/updates/preview/1.2.41/Hub_1.2.41_previa_somente_atualizacao.zip). Extraia na mesma pasta de destino, juntando as duas pastas de nome **PokeIdle Hub Community**. Confirme a substituição dos arquivos apenas na cópia nova. Este segundo ZIP contém a atualização e precisa dos arquivos do primeiro.
3. Quando for conveniente, feche o Hub atual normalmente. Para preservar o estado exato, faça uma cópia de `%APPDATA%\PokeIdleHubCommunity` com o aplicativo fechado. As versões usam o mesmo perfil local.
4. Na pasta nova, abra **PokeIdle Hub Community.exe**. Confira se aparece **1.2.41 · Prévia**.
5. Para participar, clique em **Permitir envio**. Para recusar, mantenha o envio desativado. O farm e as demais funções continuam disponíveis nos dois casos.

Quem recebeu o ZIP portátil completo da prévia pode extraí-lo em pasta nova e seguir a partir do passo 3. Não precisa instalar os dois ZIPs acima. Para voltar à versão anterior, feche a prévia e abra a cópia original. Não altere a pasta `hub-updates`.

## Privacidade

O envio começa desligado. Abra **Sobre** e **Estatísticas de uso**, ou pressione **Ctrl + Shift + F9** na janela do Hub. É possível interromper os envios ou escolher **Desativar e apagar dados**. Para confirmar a exclusão, o Hub usa a conexão com o serviço. Se a conexão cair, o envio continuará desligado e você poderá tentar a exclusão de novo.

Ao autorizar, um código aleatório do perfil local e a versão são enviados ao serviço de estatísticas do projeto na abertura e a cada dois minutos, inclusive com o Hub minimizado. Nenhum nome, conta, cookie, senha, personagem ou dado do farm é enviado por este recurso. A conexão utiliza o endereço IP para o transporte. O banco de estatísticas não o salva.

O serviço transforma o código com uma chave exclusiva do servidor e registra o último sinal de cada dia, a versão e o dia de primeira participação. O histórico diário fora da janela de 90 dias é limpo na próxima consulta ou envio. A primeira participação acompanha os registros recentes. O painel privado recebe apenas totais. A preferência é salva em `%APPDATA%\PokeIdleHubCommunity\estatisticas-opcionais-v1.json`.

## Como interpretar os números

| Métrica | Critério |
| --- | --- |
| Online agora | Último sinal recebido nos últimos cinco minutos |
| Ativas hoje, em 7 dias e em 30 dias | Instalações distintas em cada período, incluindo o dia atual no horário de Brasília |
| Novas hoje | Primeiro sinal conhecido hoje |
| Atividade diária | Instalações ativas e novas por dia |
| Versões | Última versão por instalação nos últimos 30 dias |

As quatro contas de um mesmo perfil contam uma vez. Uma pessoa com dois perfis em computadores diferentes pode contar duas vezes. Versões sem o recurso e pessoas que recusaram o envio ficam fora das novas leituras. Reinstalar sem o perfil antigo ou autorizar novamente após apagar o histórico pode gerar uma nova contagem. Os sinais são voluntários e não comprovam identidade.

## Validação

A base 1.2.40 foi verificada com a assinatura Ed25519 do canal e a integridade de seus 93 arquivos. O pacote candidato inclui 95 arquivos. O inicializador e o atualizador originais permanecem intactos. Os 12 testes locais de integração do cliente e receptor passaram, incluindo escolha inicial, preferência persistente, ausência de conexão, exclusão e contagem por período. O serviço publicado foi verificado com um identificador descartável removido ao final.

Faltam a validação do executável no Windows com o jogo aberto e a assinatura pelo procedimento de produção. O arquivo `hub-update-1.2.41.json` é destinado à preparação da atualização. Não o copie manualmente para a pasta do atualizador. Os hashes estão em [SHA256.txt](SHA256.txt).

## English

This optional statistics preview is for testing only. Extract a clean 1.2.40 ZIP and the preview update into the same new folder. Close your current Hub normally before starting the new copy. Both copies share the same local profile. Statistics are off by default. When enabled, the Hub sends a random installation ID and version every two minutes while open. Use **Ctrl + Shift + F9** to opt out or request deletion. Close the preview and open the original copy to roll back. The stable channel is unchanged.
