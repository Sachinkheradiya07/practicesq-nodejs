import express from 'express';
import "./helper/db.js"
import "./models/user.model.js";
import "./models/location.model.js";
import userrouter from './routes/user.route.js';
import locationrouter from './routes/location.route.js';

const app = express();
const PORT = 8000;

app.use(express.json());
app.use('/api/users', userrouter);
app.use('/api/locations', locationrouter);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});