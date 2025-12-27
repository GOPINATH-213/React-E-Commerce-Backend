const express = require('express');
const app = express();
const dotenv = require('dotenv');
const path = require('path');
const cors = require('cors');
const MongoDB = require('./Config/ConfigMongoDB');

app.use(express.urlencoded({extended:true}));
app.use(express.json());
dotenv.config({ path: path.join(__dirname,'./Config/config.env') });

app.use(cors({
  origin: "*", 
}));
app.use('/', require('./Routers/Get'));
app.use('/Auth', require('./Routers/Post'));

MongoDB();

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
