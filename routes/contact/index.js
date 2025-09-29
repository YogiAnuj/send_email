const express = require('express');
const sendEmail = require('../../helper/email');

const router = express.Router();

// POST /contact-us
router.post('/', async (req, res) => {
  const { firstname, lastname, email, message, mobile } = req.body;

  // Basic validation
  if (!firstname || !lastname || !email || !message || !mobile) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  // TODO: Save contact message to database or send email
  await sendEmail(firstname, lastname, email, message, mobile);
  res.status(200).json({ message: 'Your message has been received. Thank you for contacting us!' });
});

module.exports = router;