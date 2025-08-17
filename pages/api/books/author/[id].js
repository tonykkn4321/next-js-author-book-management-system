import sequelize from '../../../../lib/db';
import Book from '../../../../models/books';

export default async function handler(req, res) {
  await sequelize.sync();
  const { id: author_id } = req.query;

  if (req.method === 'GET') {
    try {
      const books = await Book.findAll({ where: { author_id } });
      return res.status(200).json(books);
    } catch (err) {
      return res.status(500).json({ error: 'Failed to fetch books by author' });
    }
  }

  res.setHeader('Allow', ['GET']);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
