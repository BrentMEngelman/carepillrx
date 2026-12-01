import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;


export enum MedicationFrequency {
  MORNING = "MORNING",
  NOON = "NOON",
  EVENING = "EVENING",
  BEDTIME = "BEDTIME",
};

export enum MedicationKind {
  PRESCRIPTION = "PRESCRIPTION",
  SUPPLEMENT = "SUPPLEMENT",
};



export interface CreateMyMedicationData {
  medication_insert: Medication_Key;
}

export interface CreateMyMedicationVariables {
  name: string;
  dosage: string;
  kind: MedicationKind;
  frequency: MedicationFrequency;
  notes?: string | null;
}

export interface DeleteMyMedicationData {
  medication_delete?: Medication_Key | null;
}

export interface DeleteMyMedicationVariables {
  id: UUIDString;
}

export interface GetMyMedicationData {
  medications: ({
    id: UUIDString;
    name: string;
    dosage: string;
    kind: MedicationKind;
    frequency: MedicationFrequency;
    notes?: string | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & Medication_Key)[];
}

export interface GetMyMedicationVariables {
  id: UUIDString;
}

export interface ListMyMedicationsData {
  medications: ({
    id: UUIDString;
    name: string;
    dosage: string;
    kind: MedicationKind;
    frequency: MedicationFrequency;
    notes?: string | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & Medication_Key)[];
}

export interface ListMyMedicationsVariables {
  limit: number;
  offset: number;
}

export interface Medication_Key {
  id: UUIDString;
  __typename?: 'Medication_Key';
}

export interface SearchMyMedicationsData {
  medications: ({
    id: UUIDString;
    name: string;
    dosage: string;
    kind: MedicationKind;
    frequency: MedicationFrequency;
    notes?: string | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & Medication_Key)[];
}

export interface SearchMyMedicationsVariables {
  search: string;
  limit: number;
  offset: number;
}

export interface UpdateMyMedicationData {
  medication_update?: Medication_Key | null;
}

export interface UpdateMyMedicationVariables {
  id: UUIDString;
  name: string;
  dosage: string;
  kind: MedicationKind;
  frequency: MedicationFrequency;
  notes?: string | null;
}

interface ListMyMedicationsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListMyMedicationsVariables): QueryRef<ListMyMedicationsData, ListMyMedicationsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListMyMedicationsVariables): QueryRef<ListMyMedicationsData, ListMyMedicationsVariables>;
  operationName: string;
}
export const listMyMedicationsRef: ListMyMedicationsRef;

export function listMyMedications(vars: ListMyMedicationsVariables, options?: ExecuteQueryOptions): QueryPromise<ListMyMedicationsData, ListMyMedicationsVariables>;
export function listMyMedications(dc: DataConnect, vars: ListMyMedicationsVariables, options?: ExecuteQueryOptions): QueryPromise<ListMyMedicationsData, ListMyMedicationsVariables>;

interface SearchMyMedicationsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: SearchMyMedicationsVariables): QueryRef<SearchMyMedicationsData, SearchMyMedicationsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: SearchMyMedicationsVariables): QueryRef<SearchMyMedicationsData, SearchMyMedicationsVariables>;
  operationName: string;
}
export const searchMyMedicationsRef: SearchMyMedicationsRef;

export function searchMyMedications(vars: SearchMyMedicationsVariables, options?: ExecuteQueryOptions): QueryPromise<SearchMyMedicationsData, SearchMyMedicationsVariables>;
export function searchMyMedications(dc: DataConnect, vars: SearchMyMedicationsVariables, options?: ExecuteQueryOptions): QueryPromise<SearchMyMedicationsData, SearchMyMedicationsVariables>;

interface GetMyMedicationRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetMyMedicationVariables): QueryRef<GetMyMedicationData, GetMyMedicationVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetMyMedicationVariables): QueryRef<GetMyMedicationData, GetMyMedicationVariables>;
  operationName: string;
}
export const getMyMedicationRef: GetMyMedicationRef;

export function getMyMedication(vars: GetMyMedicationVariables, options?: ExecuteQueryOptions): QueryPromise<GetMyMedicationData, GetMyMedicationVariables>;
export function getMyMedication(dc: DataConnect, vars: GetMyMedicationVariables, options?: ExecuteQueryOptions): QueryPromise<GetMyMedicationData, GetMyMedicationVariables>;

interface CreateMyMedicationRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateMyMedicationVariables): MutationRef<CreateMyMedicationData, CreateMyMedicationVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateMyMedicationVariables): MutationRef<CreateMyMedicationData, CreateMyMedicationVariables>;
  operationName: string;
}
export const createMyMedicationRef: CreateMyMedicationRef;

export function createMyMedication(vars: CreateMyMedicationVariables): MutationPromise<CreateMyMedicationData, CreateMyMedicationVariables>;
export function createMyMedication(dc: DataConnect, vars: CreateMyMedicationVariables): MutationPromise<CreateMyMedicationData, CreateMyMedicationVariables>;

interface UpdateMyMedicationRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateMyMedicationVariables): MutationRef<UpdateMyMedicationData, UpdateMyMedicationVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateMyMedicationVariables): MutationRef<UpdateMyMedicationData, UpdateMyMedicationVariables>;
  operationName: string;
}
export const updateMyMedicationRef: UpdateMyMedicationRef;

export function updateMyMedication(vars: UpdateMyMedicationVariables): MutationPromise<UpdateMyMedicationData, UpdateMyMedicationVariables>;
export function updateMyMedication(dc: DataConnect, vars: UpdateMyMedicationVariables): MutationPromise<UpdateMyMedicationData, UpdateMyMedicationVariables>;

interface DeleteMyMedicationRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteMyMedicationVariables): MutationRef<DeleteMyMedicationData, DeleteMyMedicationVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteMyMedicationVariables): MutationRef<DeleteMyMedicationData, DeleteMyMedicationVariables>;
  operationName: string;
}
export const deleteMyMedicationRef: DeleteMyMedicationRef;

export function deleteMyMedication(vars: DeleteMyMedicationVariables): MutationPromise<DeleteMyMedicationData, DeleteMyMedicationVariables>;
export function deleteMyMedication(dc: DataConnect, vars: DeleteMyMedicationVariables): MutationPromise<DeleteMyMedicationData, DeleteMyMedicationVariables>;

