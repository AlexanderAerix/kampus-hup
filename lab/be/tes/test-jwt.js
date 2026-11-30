import jwt from 'jsonwebtoken';

const payload = { sub: '12345', role: 'user' };

const secret = process.env.JWT_SECRET || 'rahasia-aman-sangat'; 

try {
  const token = jwt.sign(payload, secret, { expiresIn: '15m' });
  console.log('Access Token:', token);
} catch (error) {
  console.error('Gagal membuat token:', error.message);
}   

// import { SignJWT } from 'jose';

// const secret = new TextEncoder().encode(process.env.JWT_SECRET);

// const token = await new SignJWT({ sub: '12345', role: 'user' })
//   .setProtectedHeader({ alg: 'HS256' })
//   .setIssuedAt()
//   .setExpirationTime('15m')
//   .sign(secret);

// console.log('Access Token:', token);
//tes jwt:
// node test-jwt.js   
//