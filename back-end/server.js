const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const session = require('express-session');

dotenv.config();
const connectDB = require('./config/db');

const PORT = process.env.PORT || 5000;
const app = express();
const authRouter = require('./routes/authRouter');
const departmentRouter = require('./routes/departmentRouter');
const positionRouter = require('./routes/positionRouter');
const employeeRouter = require('./routes/employeeRouter');
const userRouter = require('./routes/userRouter');
const reportRouter = require('./routes/reportRouter');

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '5mb' }));
app.use(session({
    secret: process.env.SESSION_SECRET || 'secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false,
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000
    }
}));

connectDB();

app.use('/api/auth', authRouter);
app.use('/api/departments', departmentRouter);
app.use('/api/positions', positionRouter);
app.use('/api/employees', employeeRouter);
app.use('/api/users', userRouter);
app.use('/api/reports', reportRouter);

app.get('/', (req, res) => {
    res.json({ message: 'National exam system HRMS' });
});

app.listen(PORT, () => {
    console.log(`server is running on ${PORT}`);
});
