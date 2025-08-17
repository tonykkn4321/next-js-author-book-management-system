import sequelize from '../../../lib/db';
import Book from '../../../models/books';
import Author from '../../../models/authors';

export default async function handler(req, res) {
  await sequelize.sync();

  if (req.method === 'GET') {
    const books = await Book.findAll();
    return res.status(200).json(books);
  }

  if (req.method === 'POST') {
    const { title, year, author_id } = req.body;
    if (!title || !year || !author_id) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const author = await Author.findByPk(author_id);
    if (!author) return res.status(400).json({ error: 'Author does not exist' });

    try {
      const book = await Book.create({ title, year, author_id });
      return res.status(201).json(book);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  res.setHeader('Allow', ['GET', 'POST']);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
