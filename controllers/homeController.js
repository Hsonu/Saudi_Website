exports.getHome = (req, res) => {
  res.render('index', { title: 'Al Ajzl Group — Enterprise Security & Technology Solutions', page: 'home' });
};

exports.getPartners = (req, res) => {
  res.render('partners', { title: 'Technology Partners — Al Ajzl Group', page: 'partners' });
};

exports.getClients = (req, res) => {
  res.render('clients', { title: 'Our Clients — Al Ajzl Group', page: 'clients' });
};

exports.getTeam = (req, res) => {
  res.render('team', { title: 'Leadership Team — Al Ajzl Group', page: 'team' });
};

exports.getPrivacy = (req, res) => {
  res.render('privacy', { title: 'Privacy Policy — Al Ajzl Group', page: 'privacy' });
};

exports.getTerms = (req, res) => {
  res.render('terms', { title: 'Terms & Conditions — Al Ajzl Group', page: 'terms' });
};


