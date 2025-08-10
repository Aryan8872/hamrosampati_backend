import zod from "zod"
import { FURNISHING_TYPES, LISTING_TYPES, PROPERTY_TYPES, STATUS_TYPES } from "../utils/propertyTypes.js"

export const propertySchema = zod.object({
    propertyName: zod.string(
        {
            required_error: "propertyName is required",
            invalid_type_error: "propertyName type error, must be string"
        }
    ).min(6),
    propertyType: zod.enum(PROPERTY_TYPES),
    listingType: zod.enum(LISTING_TYPES),
    propertyPrice: zod.string({ required_error: "property price is required", invalid_type_error: "propertyprice must be a string" }).min(4),
    areaTotal: zod.coerce.number({ required_error: "total is required", invalid_type_error: "total area must be a float or integer" }).positive().min(4),
    bedrooms: zod.coerce.number({ required_error: "bedroom is required", invalid_type_error: "bedroom must be a integer" }).min(0),
    bathrooms: zod.coerce.number({ required_error: "bathroom is required", invalid_type_error: "bathroom must be a integer" }).min(0),
    kitchens: zod.coerce.number({ required_error: "kitchen is required", invalid_type_error: "kitchen must be a integer" }).min(0),
    floorCount: zod.coerce.number({ required_error: "floor count is required", invalid_type_error: "floor count must be a integer" }).min(1),
    furnishingStatus: zod.enum(FURNISHING_TYPES),
    yearBuilt: zod.string({ required_error: "date is required", invalid_type_error: "invalid date type" }).date(),
    address: zod.string({ required_error: "address is required", invalid_type_error: "address must be a string" }).min(4),
    city: zod.string({ required_error: "city is required", invalid_type_error: "city must be a string" }).min(4),
    district: zod.string({ required_error: "district is required", invalid_type_error: "district must be a string" }).min(4),
    latitude: zod.coerce.number({ required_error: "latitude is required", invalid_type_error: "latitude type error" }).min(-90).max(90),
    longitude: zod.coerce.number({ required_error: "longitude is required", invalid_type_error: "longitude type error" }).min(-180).max(180),
    status: zod.enum(STATUS_TYPES),
    isFeatured:zod.boolean(),
    description:zod.string()    ,
    amneties:zod.array(zod.string()).optional()

})

export const propertyUpdateSchema = propertySchema.partial()

