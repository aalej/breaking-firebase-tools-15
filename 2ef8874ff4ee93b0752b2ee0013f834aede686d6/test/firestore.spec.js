// AI Generated Tests, because ain't nobody got time for that
const {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
} = require("@firebase/rules-unit-testing");
const { setDoc, doc, getDoc, collection, query, where, getDocs } = require("firebase/firestore");
const fs = require('fs');
const { expect } = require('chai');

const PROJECT_ID = "demo-project";

describe("Firestore Basic Tests", function () {
  let testEnv;

  before(async () => {
    // Read the rules file
    const rules = fs.readFileSync("firestore.rules", "utf8");

    testEnv = await initializeTestEnvironment({
      projectId: PROJECT_ID,
      firestore: {
        rules: rules,
        host: "127.0.0.1",
        port: 8080,
      },
    });
  });

  after(async () => {
    await testEnv.cleanup();
  });

  beforeEach(async () => {
    await testEnv.clearFirestore();
  });

  describe("Basic Rules & Writes", () => {
    it("should prevent unauthorized writes", async () => {
      const unauthedDb = testEnv.unauthenticatedContext().firestore();
      await assertFails(
        setDoc(doc(unauthedDb, "users/alice"), { name: "Alice" })
      );
    });

    it("should allow authorized writes", async () => {
      const authedDb = testEnv.authenticatedContext("alice").firestore();
      await assertSucceeds(
        setDoc(doc(authedDb, "users/alice"), { name: "Alice" })
      );
    });
  });

  describe("Reads", () => {
    it("should prevent unauthorized reads", async () => {
      const authedDb = testEnv.authenticatedContext("alice").firestore();
      await setDoc(doc(authedDb, "users/alice"), { name: "Alice" });

      const unauthedDb = testEnv.unauthenticatedContext().firestore();
      await assertFails(
        getDoc(doc(unauthedDb, "users/alice"))
      );
    });

    it("should allow authorized reads and verify data", async () => {
      const authedDb = testEnv.authenticatedContext("alice").firestore();
      await setDoc(doc(authedDb, "users/alice"), { name: "Alice" });

      const snapshot = await getDoc(doc(authedDb, "users/alice"));
      expect(snapshot.exists()).to.be.true;
      expect(snapshot.data().name).to.equal("Alice");
    });
  });

  describe("Queries", () => {
    it("should perform queries correctly", async () => {
      const db = testEnv.authenticatedContext("alice").firestore();
      const itemsRef = collection(db, "items");

      // Seed data
      await Promise.all([
        setDoc(doc(itemsRef, "item1"), { type: "book", price: 10 }),
        setDoc(doc(itemsRef, "item2"), { type: "book", price: 20 }),
        setDoc(doc(itemsRef, "item3"), { type: "electronics", price: 100 }),
      ]);

      // Query for books
      const q = query(itemsRef, where("type", "==", "book"));
      const querySnapshot = await getDocs(q);

      expect(querySnapshot.size).to.equal(2);
      querySnapshot.forEach((doc) => {
        expect(doc.data().type).to.equal("book");
      });
    });
  });
});
