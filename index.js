const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const searchRouter = require('./routes/search');

const app = express();
app.use(express.json());

app.use('/search', searchRouter);

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
