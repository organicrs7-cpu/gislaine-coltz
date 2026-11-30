// Devolve só o país do visitante, que a Vercel já identifica pelo IP.
// Nenhum IP é guardado nem enviado para outro serviço.
module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'private, no-store');
  res.status(200).json({ country: req.headers['x-vercel-ip-country'] || null });
};
