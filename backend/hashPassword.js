const bcrypt = require('bcryptjs');

const password = '18810000'; // Buraya istediğin şifreyi yaz

bcrypt.hash(password, 10, (err, hash) => {
  if (err) throw err;
  console.log('Hashlenmiş şifre:', hash);
});
