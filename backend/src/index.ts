import express, { type Request, type Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose'; // let use connect and interact with databse
dotenv.config()

mongoose.connect(process.env.MONGODB_CONNECTION_STRING as string);


const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Routes
app.get('/api/test', async (req: Request, res: Response) => {
  res.json({ message: "hello from express endpoint" });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);  
});