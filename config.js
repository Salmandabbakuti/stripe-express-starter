require('dotenv').config();

const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY;
const STRIPE_ENDPOINT_SECRET = process.env.STRIPE_ENDPOINT_SECRET;

module.exports = {
  STRIPE_SECRET_KEY,
  STRIPE_ENDPOINT_SECRET
};
