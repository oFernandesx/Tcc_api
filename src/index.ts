import express from 'express';
import { Server } from  'socket.io'
import http from 'http';
import { router as authRouter } from './routes/auth';

const app = express();
const server = http.createServer(app);

app.use(express.json());
app.use("/api/auth", authRouter);


const io = new Server(server, {
  cors: {
    origin: "*"
  }
});


server.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});