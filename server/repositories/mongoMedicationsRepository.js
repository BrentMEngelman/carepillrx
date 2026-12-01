import { randomUUID } from "node:crypto";

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function toMedication(document) {
  if (!document) return null;
  const { _id, name, dosage, type, frequency, notes, createdAt, updatedAt } =
    document;
  return {
    id: _id,
    name,
    dosage,
    type,
    frequency,
    notes: notes || "",
    createdAt,
    updatedAt,
  };
}

export function createMongoMedicationsRepository(collection) {
  return Object.freeze({
    async list(ownerUid, options) {
      const filter = { ownerUid };
      if (options.search) {
        filter.name = {
          $regex: escapeRegex(options.search),
          $options: "i",
        };
      }
      if (options.type) filter.type = options.type;
      if (options.frequency) filter.frequency = options.frequency;

      const direction = options.sortOrder === "asc" ? 1 : -1;
      const documents = await collection
        .find(filter, {
          projection: { ownerUid: 0 },
        })
        .sort({ [options.sortBy]: direction })
        .skip(options.offset)
        .limit(options.limit)
        .toArray();
      return documents.map(toMedication);
    },

    async get(ownerUid, id) {
      const document = await collection.findOne(
        { _id: id, ownerUid },
        { projection: { ownerUid: 0 } },
      );
      return toMedication(document);
    },

    async create(ownerUid, input) {
      const now = new Date();
      const document = {
        _id: randomUUID(),
        ownerUid,
        ...input,
        createdAt: now,
        updatedAt: now,
      };
      await collection.insertOne(document);
      return toMedication(document);
    },

    async update(ownerUid, id, input) {
      const result = await collection.updateOne(
        { _id: id, ownerUid },
        { $set: { ...input, updatedAt: new Date() } },
      );
      return result.matchedCount ? id : null;
    },

    async delete(ownerUid, id) {
      const result = await collection.deleteOne({ _id: id, ownerUid });
      return result.deletedCount > 0;
    },
  });
}
