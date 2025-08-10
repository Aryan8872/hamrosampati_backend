import { schedule } from "node-cron";
import  Property  from "../models/propertyModel.js";

export const deletePropertySchedule = () => {
  console.log("Starting property deletion scheduler...", new Date());

  schedule("0 1 12 27 * *", async () => {
    console.log("Checking for properties to delete...", new Date());

    const propertiesToDelete = await Property.findAll({ where: { isDeleted: true } });

    if (propertiesToDelete.length === 0) {
      console.log("No properties to delete at", new Date());
      return;
    }

    await Promise.all(
      propertiesToDelete.map((prop) =>
        Property.destroy({ where: { propertyId: prop.propertyId } })
      )
    );

    console.log(`Deleted ${propertiesToDelete.length} properties at`, new Date());
  });
};
