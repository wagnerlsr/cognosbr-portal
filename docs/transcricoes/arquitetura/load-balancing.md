# Load Balancing na Prática

> Fonte de estudo: vídeo do canal **Mapa do Arquiteto** (Renato Augusto). Resumo próprio,
> reescrito para referência — não é cópia da transcrição.

## Primeiro: escala vertical
Antes de pensar em horizontal, sobe-se a máquina (mais CPU/RAM/disco). Simples, mas:
- **Recurso é limitado** (tem teto) e fica **caro** no limite.
- **SPOF** (single point of failure): uma máquina só — caiu, caiu tudo. Sem redundância.
- O crescimento continua → bate no teto → volta a sobrecarregar.

## Escala horizontal + load balancer
```
                 IP público
   Usuários ───▶ [ LOAD BALANCER ] ───┬──▶ Servidor 1  ┐
                                      ├──▶ Servidor 2  │ rede privada
                                      └──▶ Servidor 3  ┘ (só o LB acessa)
```
- Réplicas da aplicação; o LB distribui a enxurrada entre elas.
- LB tem **IP público**; os servidores ficam em **rede privada** (segurança).
- O LB roda em camada de baixo nível e aguenta muita conexão com pouco hardware — por isso ele, sozinho, segura a carga que a aplicação não seguraria.

## Tipos de load balancer
- **Hardware:** F5 Big-IP, Citrix NetScaler, A10 Thunder (GLB = balanceia entre data centers). Raro no dia a dia.
- **Software:** **nginx** (o mais usado), **HAProxy**, **Traefik**. É o que você mais vai configurar.
- **Cloud:** AWS **ALB** (L7) e **NLB** (L4); Google Cloud LB (L4 e L7); Azure Load Balancer (L4) e Application Gateway (L7).

## O ponto que separa júnior de sênior: camada 4 × camada 7 (modelo OSI)
```
 Camada 7 (aplicação)  HTTP/HTTPS, cookies, headers  ─ "atendente do correio": lê e roteia pelo conteúdo
 ...
 Camada 4 (transporte) TCP/UDP/SSL/TLS               ─ "caminhoneiro": só olha IP origem/destino, é cego
```
- **L7** — entende HTTP: roteia por rota, header, cookie; pode fazer SSL, autenticação. Mais inteligente, mais lento.
- **L4** — só vê IP origem/destino, não abre a requisição. **Muito mais rápido**, baixa latência, alto throughput.

### Quando L4
Aplicações de **conexão persistente / tempo real**: WebSocket massivo, jogos online (UDP, tolera perda de pacote), Google Meet, e **WhatsApp** (abre WebSocket cliente↔LB↔servidor). HTTP por frame/tiro seria inviável.

### Quando L7
Aplicações web HTTP normais, onde você quer rotear por caminho/host/cookie (ex.: `/api` → serviço A).

## Algoritmos de balanceamento (escolha conforme o problema)
- **Round-robin** — alterna em ordem.
- **Least connections** — manda pra instância menos ocupada.
- **IP hash / sticky session** — fixa o usuário numa instância (quando há estado).
- **Weighted** — pesos diferentes por instância (hardware desigual).
- **Health checks** — tira do rodízio quem parou de responder.

## Pré-requisito pra balancear bem
A aplicação tem que ser **stateless**: qualquer instância atende qualquer requisição. Sessão
vai pra fora (ex.: Redis), senão o balanceamento quebra.

## Relaciona com
Zero a 1 milhão de usuários, SSE/WebSocket, sistemas distribuídos.
