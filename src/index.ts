// import { eq } from "drizzle-orm";
// import { db } from "./db/index";
// import { usersTable } from "./db/schema/users";

// const main = async () => {
//   const users = await db.select().from(usersTable);
//   console.log("All:", users);

//   const [john] = await db
//     .select()
//     .from(usersTable)
//     .where(eq(usersTable.email, "john@example.com"));
//   console.log("John:", john);

//   if (!john) {
//     console.log("Not found");
//   } else {
//     console.log(john.name);
//   }

//   await db.$client.end();
// };

// main();

//* This is only for test purposes

// Update and delete
import { eq } from "drizzle-orm";
import { db } from "./db/index";
import { usersTable } from "./db/schema/users";

const main = async () => {
  const [updated] = await db
    .update(usersTable)
    .set({ age: 32 })
    .where(eq(usersTable.email, "john@example.com"))
    .returning();
  console.log("Updated:", updated);

  await db.delete(usersTable).where(eq(usersTable.email, "sara@example.com"));
  await db.$client.end();
};

main();
