import sequelize from '../../../lib/db';
import Author from '../../../models/authors';
import Book from '../../../models/books';

export default async function handler(req, res) {
  await sequelize.sync();

  if (req.method === 'GET') {
    const authors = await Author.findAll({ include: Book });
    return res.status(200).json(authors);
  }

  if (req.method === 'POST') {
    const { first_name, last_name } = req.body;
    if (!first_name || !last_name) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    try {
      const author = await Author.create({ first_name, last_name });
      return res.status(201).json(author);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  res.setHeader('Allow', ['GET', 'POST']);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
