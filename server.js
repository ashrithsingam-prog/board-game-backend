require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const validator = require('validator');

const app = express();


// SECURITY MIDDLEWARE

app.use(helmet());

app.use(cors({
  origin: "*",
  methods: ["GET", "POST"],
  credentials: true
}));

app.use(express.json());


// RATE LIMITER

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 50,
  message: 'Too many requests. Try again later.'
});

app.use(limiter);


// HOME ROUTE

app.get('/', (req, res) => {
  res.send('Backend running securely 🚀');
});


// BOOKINGS API

let bookings = [];

app.post('/api/bookings', (req, res) => {

  const { name, people, time } = req.body;

  // VALIDATION

  if (!name || !people || !time) {
    return res.status(400).json({
      message: 'All fields are required'
    });
  }

  if (!validator.isLength(name, { min: 2, max: 30 })) {
    return res.status(400).json({
      message: 'Invalid name'
    });
  }

  if (people < 1 || people > 20) {
    return res.status(400).json({
      message: 'Invalid number of people'
    });
  }

  bookings.push({
    name,
    people,
    time
  });

  res.json({
    message: 'Booking saved successfully'
  });

});


app.get('/api/bookings', (req, res) => {
  res.json(bookings);
});


// GAMES API

let games = [];

app.post('/api/games', (req, res) => {

  games.push(req.body);

  res.json({
    message: 'Game added'
  });

});


app.get('/api/games', (req, res) => {
  res.json(games);
});


// REVIEWS API

let reviews = [];

app.post('/api/reviews', (req, res) => {

  const { review } = req.body;

  if (!review) {
    return res.status(400).json({
      message: 'Review required'
    });
  }

  if (!validator.isLength(review, {
    min: 3,
    max: 200
  })) {
    return res.status(400).json({
      message: 'Invalid review length'
    });
  }

  reviews.push(req.body);

  res.json({
    message: 'Review added'
  });

});


app.get('/api/reviews', (req, res) => {
  res.json(reviews);
});


// SERVER

const PORT = process.env.PORT || 3000;

app.listen(PORT, () =>  {
  console.log(`SERVER ACTIVE ON PORT ${PORT}`);
});