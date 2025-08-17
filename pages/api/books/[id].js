import sequelize from '../../../lib/db';
import Book from '../../../models/books';

export default async function handler(req, res) {
  await sequelize.sync();
  const { id } = req.query;

  if (req.method === 'GET') {
    const book = await Book.findByPk(id);
    if (!book) return res.status(404).json({ error: 'Book not found' });
    return res.status(200).json(book);
  }

  if (req.method === 'PATCH' || req.method === 'PUT') {
    const { title, year, author_id } = req.body;
    if (!title && !year && !author_id) {
      return res.status(400).json({ error: 'No fields provided for update' });
    }

    try {
      await Book.update({ title, year, author_id }, { where: { id } });
      return res.status(200).json({ message: 'Book updated' });
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  if (req.method === 'DELETE') {
    try {
      await Book.destroy({ where: { id } });
      return res.status(200).json({ message: 'Book deleted' });
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  res.setHeader('Allow', ['GET', 'PATCH', 'PUT', 'DELETE']);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
