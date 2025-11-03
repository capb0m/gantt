import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose'; // ★ Mongoose をインポート

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// --- ★ MongoDB 接続 ---
const dbUrl = process.env.DATABASE_URL;
if (!dbUrl) {
  console.error("Error: DATABASE_URL is not set in .env file");
  process.exit(1);
}

mongoose.connect(dbUrl)
  .then(() => console.log('MongoDB connected successfully.'))
  .catch((err) => console.error('MongoDB connection error:', err));
// ------------------------

// ミドルウェアの設定
app.use(cors()); 
app.use(express.json());

// ルートエンドポイント (動作確認用)
app.get('/', (req, res) => {
  res.send('Hello from Express Server! MongoDB is connected.');
});

// (ここにタスクAPIのエンドポイントを追加していく)
// app.get('/api/tasks', ...)
// app.post('/api/tasks', ...)

// サーバー起動
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});