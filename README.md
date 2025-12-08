# Projeto MongoDB - Plataforma de Música (Equipe 5)

Este repositório contém os arquivos e scripts para a implementação de um banco de dados NoSQL (MongoDB) voltado para uma plataforma de música simples. O projeto estrutura informações essenciais de um serviço de streaming, organizando dados de artistas, músicas, álbuns, usuários e playlists.

## 📋 Descrição do Projeto

A aplicação armazena e gerencia elementos fundamentais de uma plataforma de música. O banco de dados foi modelado utilizando coleções (collections) interligadas para suportar consultas complexas, agregações e manipulação de dados.

---

## 🗂 Estrutura do Banco de Dados

O banco de dados é composto pelas seguintes coleções principais:

### 1. Músicas (`musicas`)
A principal collection do sistema.
* **Campos:** `titulo` (string), `duracao` (int), `generos` (array string), `streams` (int), `artista` (array string), `explicita` (bool), `lyrics` (string), `musica_id` (int).

### 2. Artistas (`artistas`)
Collection da qual musicas depende diretamente.
* **Campos:** `nome` (string), `data_nascimento` (string), `local` (string), `idioma` (string), `seguidores` (array de user_id - FK), `ouvintes_mensais` (int), `artista_id` (int).

### 3. Usuários (`users` / `usuarios`)
Collection referenciada pelos seguidores dos artistas.
> **Nota:** Existe um script para renomear esta coleção para "usuarios".
* **Campos:** `nome` (string), `email` (string), `senha` (string), `data_nascimento` (string), `Plano` (Objeto: nome, valor), `Local` (string), `Idioma` (string), `criado_em` (string), `foto` (string), `user_id` (int).

### 4. Álbuns (`albuns`)
Agrupa músicas pertencentes a determinados artistas.
* **Campos:** `Titulo` (string), `musicas` (Array string), `dono` (Array string), `data` (string), `generos` (Array string), `capa` (string), `album_id` (int).

### 5. Playlists (`playlist`)
Agrupamentos de músicas criados pelos usuários.
* **Campos:** `Titulo` (string), `descricao` (string), `musicas` (Array objetos {titulo}), `publica` (bool), `capa` (string), `playlist_id` (int).

---

## 🚀 Funcionalidades e Consultas Implementadas

O projeto inclui diversos scripts de consulta e manipulação de dados, demonstrando o poder do MongoDB. Alguns exemplos incluem:

### Consultas Simples e Ordenação
* Busca das Top 3 músicas com mais streams.

### Agregação (Aggregate)
* Soma total de streams de um artista específico (ex: Taylor Swift).
* Média de streams por artista.
* Classificação de músicas como "HIT" ou "normal" baseado em condicional (streams > 100.000.000).

### Atualização (Update)
* Adicionar música a uma playlist existente (`$addToSet`).
* Atualizar dados de artistas (adicionar "awards").

### Buscas Avançadas
* Encontrar álbuns com tamanho específico de array (ex: 5 músicas).
* Encontrar álbuns que pertencem a múltiplos gêneros (ex: Pop E Rock).
* Uso de JavaScript (`$where`) para lógica complexa (artistas com > 2 seguidores e > 8.000.000 ouvintes).

### Outros Recursos
* **MapReduce:** Cálculo da duração total de todas as músicas de um artista (ex: Linkin Park).
* **Lookup (Join):** Exibir informações do usuário dono de cada playlist.
* **Índices de Texto:** Busca textual em descrições de playlists (ex: procurar por "Rock").

---

## ⚙️ Como Executar

Para carregar o banco de dados e executar os scripts, siga os passos abaixo:

1. Certifique-se de ter o arquivo `loadplataforma_musica.js` neste diretório (disponível no repositório).
2. Abra o terminal do `mongosh`.
3. Garanta que o terminal esteja aberto na mesma pasta onde o arquivo `loadplataforma_musica.js` está localizado.
4. Execute o comando de carregamento: load("loadplataforma_musica.js")