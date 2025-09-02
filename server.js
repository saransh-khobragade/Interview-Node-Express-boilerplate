import express from 'express';
import bodyParser from 'body-parser';
import userRoutes from './src/routes/userRoutes.js';

const app = express();
app.use(bodyParser.json());

app.use('/api/users', userRoutes);

app.use('/*', (_req,res)=>{
  res.json({ "status":"ok"})
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});