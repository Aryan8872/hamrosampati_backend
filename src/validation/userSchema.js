import Zod from "zod" 
import { USER_TYPES } from "../utils/userTypes.js"

export const userSchema = Zod.object({
    fullName:Zod.string({required_error:"name is required", invalid_type_error:"invalid name type"}).min(4),
    email:Zod.string({required_error:"email is required", invalid_type_error:"invalid name type"}).email().min(4),
    password:Zod.string({required_error:"name is required", invalid_type_error:"invalid name type"}).min(4),
    phoneNumber:Zod.string({required_error:"name is required", invalid_type_error:"invalid name type"}).min(10),
    role:Zod.enum(USER_TYPES)
})