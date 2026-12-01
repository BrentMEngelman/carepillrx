const { queryRef, executeQuery, validateArgsWithOptions, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const MedicationFrequency = {
  MORNING: "MORNING",
  NOON: "NOON",
  EVENING: "EVENING",
  BEDTIME: "BEDTIME",
}
exports.MedicationFrequency = MedicationFrequency;

const MedicationKind = {
  PRESCRIPTION: "PRESCRIPTION",
  SUPPLEMENT: "SUPPLEMENT",
}
exports.MedicationKind = MedicationKind;

const connectorConfig = {
  connector: 'carepillrx',
  service: 'carepill-rx-service',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

const listMyMedicationsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListMyMedications', inputVars);
}
listMyMedicationsRef.operationName = 'ListMyMedications';
exports.listMyMedicationsRef = listMyMedicationsRef;

exports.listMyMedications = function listMyMedications(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(listMyMedicationsRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const searchMyMedicationsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'SearchMyMedications', inputVars);
}
searchMyMedicationsRef.operationName = 'SearchMyMedications';
exports.searchMyMedicationsRef = searchMyMedicationsRef;

exports.searchMyMedications = function searchMyMedications(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(searchMyMedicationsRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const getMyMedicationRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetMyMedication', inputVars);
}
getMyMedicationRef.operationName = 'GetMyMedication';
exports.getMyMedicationRef = getMyMedicationRef;

exports.getMyMedication = function getMyMedication(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getMyMedicationRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
}
;

const createMyMedicationRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateMyMedication', inputVars);
}
createMyMedicationRef.operationName = 'CreateMyMedication';
exports.createMyMedicationRef = createMyMedicationRef;

exports.createMyMedication = function createMyMedication(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createMyMedicationRef(dcInstance, inputVars));
}
;

const updateMyMedicationRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateMyMedication', inputVars);
}
updateMyMedicationRef.operationName = 'UpdateMyMedication';
exports.updateMyMedicationRef = updateMyMedicationRef;

exports.updateMyMedication = function updateMyMedication(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(updateMyMedicationRef(dcInstance, inputVars));
}
;

const deleteMyMedicationRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteMyMedication', inputVars);
}
deleteMyMedicationRef.operationName = 'DeleteMyMedication';
exports.deleteMyMedicationRef = deleteMyMedicationRef;

exports.deleteMyMedication = function deleteMyMedication(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(deleteMyMedicationRef(dcInstance, inputVars));
}
;
