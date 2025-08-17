import sequelize from '../../../lib/db';
import Author from '../../../models/authors';
import Book from '../../../models/books';

export default async function handler(req, res) {
  await sequelize.sync();
  const { id } = req.query;

  if (req.method === 'GET') {
    const author = await Author.findByPk(id, { include: Book });
    if (!author) return res.status(404).json({ error: 'Author not found' });
    return res.status(200).json(author);
  }

  if (req.method === 'PATCH' || req.method === 'PUT') {
    const { first_name, last_name } = req.body;
    if (!first_name && !last_name) {
      return res.status(400).json({ error: 'No fields provided for update' });
    }

    try {
      await Author.update({ first_name, last_name }, { where: { id } });
      return res.status(200).json({ message: 'Author updated' });
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  if (req.method === 'DELETE') {
    try {
      await Author.destroy({ where: { id } });
      return res.status(200).json({ message: 'Author deleted' });
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  res.setHeader('Allow', ['GET', 'PATCH', 'PUT', 'DELETE']);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
