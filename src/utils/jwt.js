const jwt = require('jsonwebtoken');

function sign(data) {
  return jwt.sign(data, process.env.JWT_SECRET);
}

function getToken(authHeader) {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    const error = new Error('Token mal hecho o no fue proporcionado');
    error.status = 400;
    throw error;
  }
  return authHeader.replace('Bearer ', '');
}

function verify(token) {
  return jwt.verify(token, process.env.JWT_SECRET);
}

function decode(authHeader) {
  const token = getToken(authHeader);
  return verify(token);
}

module.exports = { sign, getToken, verify, decode };
