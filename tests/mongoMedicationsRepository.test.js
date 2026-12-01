import assert from "node:assert/strict";
import { test } from "node:test";
import { createMongoMedicationsRepository } from "../server/repositories/mongoMedicationsRepository.js";

test("medication list filters are owner-scoped and pagination is bounded by options", async () => {
  const calls = {};
  const collection = {
    find(filter, options) {
      calls.filter = filter;
      calls.projection = options.projection;
      return {
        sort(sort) {
          calls.sort = sort;
          return this;
        },
        skip(offset) {
          calls.offset = offset;
          return this;
        },
        limit(limit) {
          calls.limit = limit;
          return this;
        },
        async toArray() {
          return [];
        },
      };
    },
  };
  const repository = createMongoMedicationsRepository(collection);

  await repository.list("patient-123", {
    search: "a.*",
    type: "Prescription",
    frequency: "Morning",
    sortBy: "name",
    sortOrder: "asc",
    offset: 10,
    limit: 25,
  });

  assert.deepEqual(calls.filter, {
    ownerUid: "patient-123",
    name: { $regex: "a\\.\\*", $options: "i" },
    type: "Prescription",
    frequency: "Morning",
  });
  assert.deepEqual(calls.sort, { name: 1 });
  assert.equal(calls.offset, 10);
  assert.equal(calls.limit, 25);
  assert.deepEqual(calls.projection, { ownerUid: 0 });
});

test("create and read keep owner metadata private and return the shared medication shape", async () => {
  let storedDocument;
  const collection = {
    async insertOne(document) {
      storedDocument = document;
    },
    async findOne(filter) {
      assert.deepEqual(filter, {
        _id: storedDocument._id,
        ownerUid: "patient-123",
      });
      return storedDocument;
    },
  };
  const repository = createMongoMedicationsRepository(collection);

  const created = await repository.create("patient-123", {
    name: "Example",
    dosage: "10mg",
    type: "Prescription",
    frequency: "Morning",
    notes: "",
  });
  const read = await repository.get("patient-123", created.id);

  assert.match(created.id, /^[0-9a-f-]{36}$/i);
  assert.equal(storedDocument.ownerUid, "patient-123");
  assert.equal(read.name, "Example");
  assert.equal(Object.hasOwn(read, "ownerUid"), false);
});

test("update and delete operations scope records to the verified owner", async () => {
  const calls = [];
  const collection = {
    async updateOne(filter) {
      calls.push(["update", filter]);
      return { matchedCount: 1 };
    },
    async deleteOne(filter) {
      calls.push(["delete", filter]);
      return { deletedCount: 1 };
    },
  };
  const repository = createMongoMedicationsRepository(collection);

  await repository.update("patient-123", "medication-id", {
    name: "Example",
  });
  await repository.delete("patient-123", "medication-id");

  assert.deepEqual(calls, [
    ["update", { _id: "medication-id", ownerUid: "patient-123" }],
    ["delete", { _id: "medication-id", ownerUid: "patient-123" }],
  ]);
});
