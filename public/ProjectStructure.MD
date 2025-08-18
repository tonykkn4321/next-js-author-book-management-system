#   Project Structure:
your-project/
├── pages/
│   └── api/
│       ├── authors/
│       │   ├── index.js        # GET all authors, POST new author
│       │   └── [id].js         # GET, PATCH, DELETE author by ID
│       └── books/
│           ├── index.js        # GET all books, POST new book
│           ├── [id].js         # GET, PATCH, DELETE book by ID
│           └── author/
│               └── [id].js     # GET books by author ID
├── models/
│   ├── authors.js
│   └── books.js
├── lib/
│   └── db.js                   # Sequelize + SQLite setup
├── utils/
│   └── respond.js              # Response helpers
├── .env.local
└── package.json


#   Install Next.js:
npx create-next-app@latest author-book-app
cd author-book-app

#   Install dependencies:
npm install sequelize sqlite3
npm install mysql2
npm install pg pg-hstore  (for Postgret)





