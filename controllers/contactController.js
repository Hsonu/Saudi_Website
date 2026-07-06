exports.getContact = (req, res) => {
  res.render('contact', { title: 'Contact Us — Al Ajzl Group', page: 'contact' });
};

exports.submitContact = async (req, res) => {
  try {
    const { name, email, phone, company, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, error: 'Required fields missing.' });
    }
    console.log('📩 Contact form submission:', { name, email, subject });
    res.json({ success: true, message: 'Thank you for contacting us! We will respond shortly.' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Server error. Please try again.' });
  }
};
