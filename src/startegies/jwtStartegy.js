// config/passport-jwt.js
import dotenv from 'dotenv';
import { ExtractJwt, Strategy as JwtStrategy } from 'passport-jwt';
import modelPromise from '../models/index.js';

dotenv.config();

const cookieExtractor = (req) => {
  let token = null;
  if (req && req.cookies) {
    token = req.cookies['access_token'];
  }
  return token;
};

const options = {
  jwtFromRequest: cookieExtractor,
  secretOrKey: process.env.JWT_SECRET
};

const jwtStrategy = new JwtStrategy(options, async (jwt_payload, done) => {
  try {
    console.log(jwt_payload)
    const models = await modelPromise;
    const user = await models.User.findByPk(jwt_payload.id);  

    if (!user) return done(null, false);
    return done(null, user);
  } catch (err) {
    return done(err, false);
  }
});

export default jwtStrategy;
