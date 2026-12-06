# Como armazenar senhas no banco (do jeito certo)

> Fonte de estudo: vídeo do canal **Mapa do Arquiteto** (Renato Augusto). Resumo próprio,
> reescrito para referência — não é cópia da transcrição.

## A evolução (cada etapa resolve a falha da anterior)
```
plaintext  →  MD5/SHA-1  →  hash + salt  →  bcrypt / argon2 (CPU-hard)
```

## 1. Plaintext (anos 90) — NUNCA
Senha gravada como o usuário digitou. Com **SQL Injection** popularizando vazamentos, a senha ia
exposta. Pior: gente reusa senha em vários serviços → vaza um, cai a vida inteira. Caso **RockYou
(2009)**: 32 milhões de senhas em texto puro. As listas "RockYou" (bilhões de senhas reais) são
usadas em ataques até hoje.

## 2. Hash MD5/SHA-1 — melhor, mas furado
Hash tem 3 propriedades: **determinístico** (mesma entrada → mesma saída), **efeito avalanche**
(muda 1 bit → muda tudo), **unidirecional** (só vai, não volta).
Problemas:
- **Rápido demais** (bilhões/s) → brute force trivial.
- Senhas iguais → **hashes iguais** (quebra uma, leva as outras de brinde).
- **Ataque de pré-computação / rainbow table:** o atacante pré-hasheia uma wordlist (RockYou) e
  só compara com o banco vazado. "Decrypt MD5" online é isso — não é reverter o hash.

## 3. Salt — resolve a pré-computação, não a velocidade
```
hash( senha + salt_aleatório_por_usuário )  →  guarda hash + salt no banco
```
- Senhas iguais agora geram hashes **diferentes** (salt diferente por usuário).
- O **salt pode ficar visível** no banco: ele não é segredo, serve para inutilizar a tabela
  pré-computada (o atacante teria que re-hashear a wordlist inteira **para cada usuário**).
- **Mas** MD5/SHA continuam rápidos → mesmo re-hasheando 29 bi por linha, o atacante faz "com o
  pé nas costas". Salt sim, MD5/SHA **não**.

## 4. Algoritmos especializados (CPU-hard) — o jeito certo hoje
**bcrypt**, **PBKDF2**, scrypt, **argon2**. Também determinísticos/avalanche/unidirecionais, mas:
- **Lentos de propósito** (velocidade era o problema → agora é a defesa).
- **Geram o salt nativamente** (não precisa concatenar na mão).
- Têm **fator de trabalho / custo** ajustável (sobe conforme o hardware melhora).

Exemplo (PHP): `password_hash($senha, PASSWORD_BCRYPT, ['cost' => 12])`
```
$2a$12$R9h/cIPz0gi.URNNX3kh2O...hashfinal
 │   │   └ salt (gerado pelo próprio bcrypt)   └ hash
 │   └ fator de trabalho = 12
 └ versão do algoritmo
```
**Fator de trabalho** é logarítmico: custo 12 → `2^12 = 4096` rodadas, forçando a CPU a demorar.
Login legítimo: ~1 hash, imperceptível. Ataque: bilhões de hashes lentos → inviável.

## Relaciona com
Segurança, SQL Injection, autenticação, JWT.
