app.post('/webhook', (req, res) => {
  const intent = req.body.queryResult.intent.displayName;
  const hari = req.body.queryResult.parameters.hari;

  const jadwalDB = {
    senin: [
      {jam:"07:00-08:00", mapel:"Matematika"},
      {jam:"08:00-09:00", mapel:"Bahasa Indonesia"}
    ],
    selasa: [{jam:"07:00-08:00", mapel:"IPA"}]
  };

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
