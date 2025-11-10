import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv';
import { sql } from './config/db.js'; // Importing the database connection
import productRoutes from './routes/productRoutes.js'; // Importing product routes
import { aj } from './lib/arcjet.js';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import authRoutes from './routes/authRoutes.js';
import cartRoutes from './routes/cartRoutes.js';

dotenv.config(); // Load environment variables from .env file
const app= express();
const PORT = process.env.PORT || 3000; // Use PORT from environment variables or default to 3000
const server = http.createServer(app);
const io = new SocketIOServer(server, {
  cors: {
    origin: 'http://localhost:5173',
    methods: ['GET','POST','PUT','DELETE'],
    credentials: true
  }
});

app.set('io', io);

io.on('connection', (socket) => {
  // client should emit 'auth' with { userId } after login
  socket.on('auth', ({ userId }) => {
    if (!userId) return;
    const room = `user:${userId}`;
    socket.join(room);
  });
});

console.log(PORT);
app.use(cors());//cors is a middleware that enables Cross-Origin Resource Sharing (CORS) in Express applications, allowing resources to be requested from different origins.
app.use(express.json());//express.json() is a built-in middleware function in Express. It parses incoming requests with JSON payloads and is based on body-parser.
app.use(helmet());//helemt is a middleware that helps secure Express apps by setting various HTTP headers.
app.use(morgan('dev'));//morgan is a middleware that logs HTTP requests in the Apache combined format.



//apply arject rate limiting and bot detection middleware to all routes

app.use(async (req, res, next) => {
    
    try {
        const decision=await aj.protect(req,{
            requested:1 //specify the number of requests made by the client or each request consumes 1 token
        })

        if(decision.isDenied()){
            if(decision.reason.isRateLimit()){
                res.status(429).json({ error: 'Rate limit exceeded. Please try again later.' });
            }
            else if(decision.reason.isBot()){
                res.status(403).json({ error: 'Access denied for bots.' });
            }
            else{
                res.status(403).json({ error: 'Access denied.' });
            }
            return
        }
        //check for spoofed bots
          if (decision.results.some((result) => result.reason.isBot() && result.reason.isSpoofed())) {
      res.status(403).json({ error: "Spoofed bot detected" });
      return;
    }

        next(); // Proceed to the next middleware or route handler if the request is allowed
    } catch (error) {
        console.log('Error in Arcjet middleware:', error);
    }

})


app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/cart', cartRoutes);




async function initDB(){
    try{
        await sql`
            CREATE TABLE IF NOT EXISTS products (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            image VARCHAR(255) NOT NULL,
            price DECIMAL(10, 2) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`;

        await sql`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                email VARCHAR(255) UNIQUE NOT NULL,
                password_hash VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )`;

        await sql`
            CREATE TABLE IF NOT EXISTS carts (
                id SERIAL PRIMARY KEY,
                user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )`;

        await sql`
            CREATE TABLE IF NOT EXISTS cart_items (
                id SERIAL PRIMARY KEY,
                cart_id INTEGER NOT NULL REFERENCES carts(id) ON DELETE CASCADE,
                product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
                qty INTEGER NOT NULL DEFAULT 1,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                UNIQUE(cart_id, product_id)
            )`;


    }catch(error){
        console.error('Error initializing database:', error);
    }
    

            
}


// Initialize the database
initDB().then(() => {
    console.log('Database initialized successfully');
    server.listen(PORT, () => {
    console.log('Server is running on port', PORT);
})
}).catch((error) => {
    console.error('Error initializing database:', error);
});
