

const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname)); 


const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',         
    password: 'root',         
    database: 'online_exam_system'
});


db.connect((err) => {
    if(err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL database');
        
    
    createTables();
});


function createTables() {
    
    const createUsersTable = `
        CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            email VARCHAR(100) UNIQUE NOT NULL,
            password VARCHAR(100) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `;
    
   
    const createResultsTable = `
        CREATE TABLE IF NOT EXISTS results (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT,
            subject VARCHAR(50),
            score INT,
            total_questions INT,
            percentage DECIMAL(5,2),
            exam_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id)
        )
    `;
    
    db.query(createUsersTable, (err) => {
        if(err) console.error('Error creating users table:', err);
        else console.log('Users table ready');
    });
    
    db.query(createResultsTable, (err) => {
        if(err) console.error('Error creating results table:', err);
        else console.log('Results table ready');
    });
}


app.post('/resetExamStatus', (req, res) => {
    const { userId } = req.body;
    
    res.json({ success: true, message: 'Exam status reset successfully' });
});
app.post('/signup', (req, res) => {
    const { name, email, password } = req.body;
    
   
    if(!name || !email || !password) {
        return res.json({ success: false, message: 'All fields are required' });
    }
    
   
    const checkQuery = 'SELECT * FROM users WHERE email = ?';
    db.query(checkQuery, [email], (err, results) => {
        if(err) {
            console.error('Error checking email:', err);
            return res.json({ success: false, message: 'Database error' });
        }
        
        if(results.length > 0) {
            return res.json({ success: false, message: 'Email already registered' });
        }
        
        
        const insertQuery = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
        db.query(insertQuery, [name, email, password], (err, result) => {
            if(err) {
                console.error('Error inserting user:', err);
                return res.json({ success: false, message: 'Registration failed' });
            }
            
            res.json({ 
                success: true, 
                message: 'Registration successful!',
                userId: result.insertId,
                name: name
            });
        });
    });
});


app.post('/login', (req, res) => {
    const { email, password } = req.body;
    
    
    if(!email || !password) {
        return res.json({ success: false, message: 'All fields are required' });
    }
    
    
    const query = 'SELECT * FROM users WHERE email = ? AND password = ?';
    db.query(query, [email, password], (err, results) => {
        if(err) {
            console.error('Error during login:', err);
            return res.json({ success: false, message: 'Database error' });
        }
        
        if(results.length === 0) {
            return res.json({ success: false, message: 'Invalid email or password' });
        }
        
        const user = results[0];
        res.json({ 
            success: true, 
            message: 'Login successful!',
            userId: user.id,
            name: user.name
        });
    });
});


app.post('/saveResult', (req, res) => {
    const { userId, subject, score, total, percentage } = req.body;
    
    const query = 'INSERT INTO results (user_id, subject, score, total_questions, percentage) VALUES (?, ?, ?, ?, ?)';
    db.query(query, [userId, subject, score, total, percentage], (err, result) => {
        if(err) {
            console.error('Error saving result:', err);
            return res.json({ success: false, message: 'Failed to save result' });
        }
        
        res.json({ success: true, message: 'Result saved successfully' });
    });
});

app.get('/getResults/:userId', (req, res) => {
    const userId = req.params.userId;
    
    const query = 'SELECT * FROM results WHERE user_id = ? ORDER BY exam_date DESC';
    db.query(query, [userId], (err, results) => {
        if(err) {
            console.error('Error getting results:', err);
            return res.json({ success: false, message: 'Database error' });
        }
        
        res.json({ success: true, results: results });
    });
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'signup.html'));
});

app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'login.html'));
});

app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'dashboard.html'));
});

app.get('/exam', (req, res) => {
    res.sendFile(path.join(__dirname, 'exam.html'));
});

app.get('/result', (req, res) => {
    res.sendFile(path.join(__dirname, 'result.html'));
});
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});