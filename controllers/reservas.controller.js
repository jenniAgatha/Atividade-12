const db = require("../db");

module.exports = {
  listarReservas: async (req, res) => {
    try {
      const [rows] = await db.query(`
        SELECT r.id, r.data_retirada, r.data_devolucao, r.confirmado_email,
               u.nome AS usuario, l.titulo AS livro
        FROM reservas r
        JOIN usuarios u ON r.usuario_id = u.id
        JOIN livros l ON r.livro_id = l.id
      `);
      res.json(rows);
    } catch (e) {
      res.status(500).json({ erro: "Erro ao listar reservas" });
    }
  },



  criarReserva: async (req, res) => {
    try {
      const { usuario_id, livro_id, data_retirada, data_devolucao } = req.body;
      if (!usuario_id || !livro_id || !data_retirada || !data_devolucao)
        return res.status(400).json({ mensagem: "Campos obrigatórios faltando" });

      const [r] = await db.query(
        "INSERT INTO reservas (usuario_id, livro_id, data_retirada, data_devolucao) VALUES (?,?,?,?)",
        [usuario_id, livro_id, data_retirada, data_devolucao]
      );
      res.status(201).json({ id: r.insertId, mensagem: "Reserva criada com sucesso" });
    } catch (e) {
      res.status(500).json({ erro: "Erro ao criar reserva" });
    }
  },



  

  excluirReserva: async (req, res) => {
    try {
      const { id } = req.params;
      const [r] = await db.query("DELETE FROM reservas WHERE id=?", [id]);
      if (r.affectedRows === 0)
        return res.status(404).json({ mensagem: "Reserva não encontrada" });

      res.json({ mensagem: "Reserva excluída com sucesso" });
    } catch (e) {
      res.status(500).json({ erro: "Erro ao excluir reserva" });
    }
  }
};
