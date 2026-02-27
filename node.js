app.post('/webhook', (req, res) => {
  const intent = req.body.queryResult.intent.displayName;
  const hari = req.body.queryResult.parameters.hari;

  const jadwalDB = {
    senin: [
      {jam:"08:10", mapel:"bahasa bali"},
      {jam:"10:40", mapel:"ipas"}
     {jam:"14:20", mapel:"bahasa indonesia"}
    ],
    selasa: [
      {jam:"07:30", mapel:"pjok"}]
      {jam:"09:30", mapel:"dda"},
      {jam:"08:00-09:00", mapel:"matematika"}
    ],
rabu: [
      {jam:"07:30", mapel:"ppkn"}]
      {jam:"08:50", mapel:"matematika"},
      {jam:"10:40", mapel:"seni budaya"}
     {jam:"12:00", mapel:"sejarah"}]
      {jam:"13:40", mapel:"bk"},
      {jam:"14:20", mapel:"bahasa indonesia"}  
};
kamis: [
      {jam:"07:30", mapel:"kka"}]
      {jam:"08:50", mapel:"dda"},
      {jam:"13:40", mapel:"agama"}

jumat: [
      {jam:"07:30", mapel:"informatika"}]
      {jam:"11:20", mapel:"bahasa inggris"},
      

if (!hari) {
    return res.json({
      fulfillmentText: "Untuk hari apa jadwalnya? (Senin–Jumat)"
    });
  }

  const data = jadwalDB[hari.toLowerCase()];
  if (!data) {
    return res.json({
      fulfillmentText: `Maaf, jadwal hari ${hari} belum ada.`
    });
  }

  const detail = data.map(x => `${x.jam} ${x.mapel}`).join(", ");
  return res.json({
    fulfillmentText: `Jadwal hari ${hari}: ${detail}.`
  });
});
