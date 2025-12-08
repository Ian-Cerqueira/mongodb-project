// Top 3 músicas com mais streams:
db.musicas.find().sort({ streams: -1}).limit(3).pretty()

// Soma total de streams das músicas com Taylor Swift:
db.musicas.aggregate ([{$match: {artista: {$in: ["Taylor Swift"]}}}, {$group: {_id: "Taylor Swift", streams_totais: {$sum: "$streams"}}}])

// Adicionado uma música à playlist 5
db.playlist.updateOne({playlist_id: 5}, {$addToSet: {musicas: {titulo: "Mass Destruction"} }})

// Encontrar um álbum com exatamente 5 músicas.
db.albuns.findOne({musicas: {$size: 5}}, {titulo: 1, dono: 1, _id: 0})

// Conta quantos artistas têm mais do que 50.000.000 ouvintes mensais
db.artistas.find({ouvintes_mensais: {$gte: 50000000}}, {nome: 1, _id:0}).count()

// Checa se todos os usuários possuem foto
db.users.find({ foto: { $exists: true } })

// Display das informações do usuário dono de cada playlist
db.playlist.aggregate([ { $lookup: { from: "users", localField: "dono", foreignField: "user_id", as: "user_info"} }])

// Colocar awards para Lô Borges
db.artistas.updateOne({nome: "Lo Borges"}, {$set: {"awards": ["O do vovo", "lan e fa"]}})

// Retorna o álbum mais recente da base de dados
db.albuns.aggregate ([{ $group: {_id: null, dataMaisRecente: { $max: "$data"} } }, { $lookup: { from: "albuns", localField: "dataMaisRecente", foreignField: "data", as: "album" } }, { $project: {_id: 0, album: { $filter: { input: "$album", as: "a", cond: { $eq: ["$$a.data", "$dataMaisRecente"]}}}}} ])

// Retorna a média de streams de cada artista
db.musicas.aggregate([{ $group: {_id: "$artista", media_streams: { $avg: "$streams" } } }])

// Acha os álbuns que são pop e rock ao mesmo tempo
db.albuns.find({generos: {$all: ["Pop", "Rock"]}})

// Classifica músicas como hit se tem mais do que 100.000.000 de streams
db.musicas.aggregate ([{ $project: { artista: 1, streams: 1, titulo: 1, categoria: { $cond: { if: { $gt: ["$streams", 100000000] }, then: "HIT", else: "normal" } } } }])

// Encontra artistas que tem mais do que 2 seguidores e mais do que 8.000.000 ouvintes mensais
db.artistas.find({$where: function() {return this.seguidores.length > 2 && this.ouvintes_mensais > 8000000}})

// Encontra todas as playlists que tem rock na descrição (Rodar as duas em ordem separadamente)
db.playlist.createIndex({descricao: "text"})
db.playlist.find({$text: {$search: "Rock"}})

// Duração de todas as músicas de LP
let lp = "Linkin Park"; db.musicas.mapReduce(function() { emit("Total Linkin Park", this.duracao); },function(k, v) { return Array.sum(v); },{query: { "artista": lp },out: { inline: 1 }});

// Renomear coleção
db.adminCommand({renameCollection: "plataforma_musica.users", to: "plataforma_musica.usuarios" })