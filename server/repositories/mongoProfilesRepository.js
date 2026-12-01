export function createMongoProfilesRepository(collection) {
  return Object.freeze({
    async upsertPatientProfile({ uid, email, displayName }) {
      const now = new Date();
      await collection.updateOne(
        { _id: uid },
        {
          $set: {
            email,
            displayName,
            updatedAt: now,
          },
          $setOnInsert: {
            role: "patient",
            createdAt: now,
          },
        },
        { upsert: true },
      );

      return { uid, email, displayName, role: "patient" };
    },
  });
}
