import bcrpyt from "bcrypt"
import passport from "passport"
import { Strategy } from "passport-local"
import User from "../models/userModel.js"

import modelPromise from "../models/index.js"

passport.serializeUser((user, done) => {
    console.log("insiide serializer")
    console.log(user)
    done(null, user.id)
})      //takes user and storing it in session 

passport.deserializeUser(async (id, done) => {
    const models = await modelPromise;  // await inside async fn
    try {
        const findUser = await models.User.findByPk(id)
        if (!findUser) throw new Error("user not found")
        done(null, findUser)         //attaches to the rq.user object 
    } catch (err) {
        done(err, null)
    }
})

export default passport.use(
    new Strategy({ usernameField: "email" }, async (username, password, done) => {
        console.log(username, password)
        const models = await modelPromise;  // await inside async fn

        try {
            const findUser = await models.User.findOne({
                where: {
                    email: username
                }
            })
            if (!findUser) {
                throw new Error("user not found")
            }
            const isMatch = await bcrpyt.compare(password, findUser.passwordHash)
            if (!isMatch) {
                return done(null, false, { message: 'Incorrect password' });
            }
            done(null, findUser)
        } catch (err) {
            done(err, null)
        }
    })
)