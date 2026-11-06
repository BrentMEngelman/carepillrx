export const DummyAPI = {
  loginWithFirebase: async (email, password) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          uid: "usr_8923748234",
          email: email,
          displayName: "Eleanor Vance",
          photoURL: null,
        });
      }, 800);
    });
  },

  sendScheduleToDoctor: async (payload) => {
    console.log("[DUMMY API] Transmitting Schedule Payload:", payload);
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          status: "SUCCESS",
          confirmationId: `RX-CONF-${Math.floor(100000 + Math.random() * 900000)}`,
          timestamp: new Date().toISOString(),
        });
      }, 1200);
    });
  },

  syncFHIRHealthRecords: async (patientId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, importedItems: 0 });
      }, 1000);
    });
  },
};
