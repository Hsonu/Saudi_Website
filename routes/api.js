const express = require('express');
const router = express.Router();

/* API endpoint for contact form (AJAX) */
router.post('/contact', async (req, res) => {
  try {
    const { name, email, phone, company, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, error: 'Name, email, and message are required.' });
    }
    /* In production, save to DB and send email */
    console.log('📩 New contact submission:', { name, email, subject });
    res.json({ success: true, message: 'Thank you! We will get back to you shortly.' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Something went wrong. Please try again.' });
  }
});

/* API endpoint for newsletter subscription */
router.post('/newsletter', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ success: false, error: 'Email is required.' });
    console.log('📧 Newsletter subscription:', email);
    res.json({ success: true, message: 'Successfully subscribed to our newsletter!' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Something went wrong.' });
  }
});

module.exports = router;
