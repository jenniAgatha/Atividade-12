const db = require("../db");

module.exports = {
  listarFavoritos: async (req, res) => {
    try {
      const [rows] = await db.query(`
        SELECT f.id, f.data_favoritado,
               u.nome AS usuario,
               l.titulo AS livro
        FROM favoritos f
        JOIN usuarios u ON f.usuario_id = u.id
        JOIN livros l ON f.livro_id = l.id
      `);
      res.json(rows);
    } catch (e) {
      res.status(500).json({ erro: "Erro ao listar favoritos" });
    }
  },

  criarFavorito: async (req, res) => {
    try {
      const { usuario_id, livro_id } = req.body;
      if (!usuario_id || !livro_id)
        return res.status(400).json({ mensagem: "usuario_id e livro_id são obrigatórios" });

      const [r] = await db.query(
        "INSERT INTO favoritos (usuario_id, livro_id) VALUES (?,?)",
        [usuario_id, livro_id]
      );
      res.status(201).json({ id: r.insertId, mensagem: "Favorito criado" });
    } catch (e) {
      res.status(500).json({ erro: "Erro ao criar favorito" });
    }
  },

  excluirFavorito: async (req, res) => {
    try {
      const { id } = req.params;
      const [r] = await db.query("DELETE FROM favoritos WHERE id=?", [id]);
      if (r.affectedRows === 0)
        return res.status(404).json({ mensagem: "Favorito não encontrado" });

      res.json({ mensagem: "Favorito excluído" });
    } catch (e) {
      res.status(500).json({ erro: "Erro ao excluir favorito" });
    }
  }
};
