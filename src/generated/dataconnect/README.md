# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `carepillrx`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*ListMyMedications*](#listmymedications)
  - [*SearchMyMedications*](#searchmymedications)
  - [*GetMyMedication*](#getmymedication)
- [**Mutations**](#mutations)
  - [*CreateMyMedication*](#createmymedication)
  - [*UpdateMyMedication*](#updatemymedication)
  - [*DeleteMyMedication*](#deletemymedication)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `carepillrx`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@carepillrx/dataconnect` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@carepillrx/dataconnect';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@carepillrx/dataconnect';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `carepillrx` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## ListMyMedications
You can execute the `ListMyMedications` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
listMyMedications(vars: ListMyMedicationsVariables, options?: ExecuteQueryOptions): QueryPromise<ListMyMedicationsData, ListMyMedicationsVariables>;

interface ListMyMedicationsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListMyMedicationsVariables): QueryRef<ListMyMedicationsData, ListMyMedicationsVariables>;
}
export const listMyMedicationsRef: ListMyMedicationsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listMyMedications(dc: DataConnect, vars: ListMyMedicationsVariables, options?: ExecuteQueryOptions): QueryPromise<ListMyMedicationsData, ListMyMedicationsVariables>;

interface ListMyMedicationsRef {
  ...
  (dc: DataConnect, vars: ListMyMedicationsVariables): QueryRef<ListMyMedicationsData, ListMyMedicationsVariables>;
}
export const listMyMedicationsRef: ListMyMedicationsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listMyMedicationsRef:
```typescript
const name = listMyMedicationsRef.operationName;
console.log(name);
```

### Variables
The `ListMyMedications` query requires an argument of type `ListMyMedicationsVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListMyMedicationsVariables {
  limit: number;
  offset: number;
}
```
### Return Type
Recall that executing the `ListMyMedications` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListMyMedicationsData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListMyMedications`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listMyMedications, ListMyMedicationsVariables } from '@carepillrx/dataconnect';

// The `ListMyMedications` query requires an argument of type `ListMyMedicationsVariables`:
const listMyMedicationsVars: ListMyMedicationsVariables = {
  limit: ..., 
  offset: ..., 
};

// Call the `listMyMedications()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listMyMedications(listMyMedicationsVars);
// Variables can be defined inline as well.
const { data } = await listMyMedications({ limit: ..., offset: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listMyMedications(dataConnect, listMyMedicationsVars);

console.log(data.medications);

// Or, you can use the `Promise` API.
listMyMedications(listMyMedicationsVars).then((response) => {
  const data = response.data;
  console.log(data.medications);
});
```

### Using `ListMyMedications`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listMyMedicationsRef, ListMyMedicationsVariables } from '@carepillrx/dataconnect';

// The `ListMyMedications` query requires an argument of type `ListMyMedicationsVariables`:
const listMyMedicationsVars: ListMyMedicationsVariables = {
  limit: ..., 
  offset: ..., 
};

// Call the `listMyMedicationsRef()` function to get a reference to the query.
const ref = listMyMedicationsRef(listMyMedicationsVars);
// Variables can be defined inline as well.
const ref = listMyMedicationsRef({ limit: ..., offset: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listMyMedicationsRef(dataConnect, listMyMedicationsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.medications);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.medications);
});
```

## SearchMyMedications
You can execute the `SearchMyMedications` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
searchMyMedications(vars: SearchMyMedicationsVariables, options?: ExecuteQueryOptions): QueryPromise<SearchMyMedicationsData, SearchMyMedicationsVariables>;

interface SearchMyMedicationsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: SearchMyMedicationsVariables): QueryRef<SearchMyMedicationsData, SearchMyMedicationsVariables>;
}
export const searchMyMedicationsRef: SearchMyMedicationsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
searchMyMedications(dc: DataConnect, vars: SearchMyMedicationsVariables, options?: ExecuteQueryOptions): QueryPromise<SearchMyMedicationsData, SearchMyMedicationsVariables>;

interface SearchMyMedicationsRef {
  ...
  (dc: DataConnect, vars: SearchMyMedicationsVariables): QueryRef<SearchMyMedicationsData, SearchMyMedicationsVariables>;
}
export const searchMyMedicationsRef: SearchMyMedicationsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the searchMyMedicationsRef:
```typescript
const name = searchMyMedicationsRef.operationName;
console.log(name);
```

### Variables
The `SearchMyMedications` query requires an argument of type `SearchMyMedicationsVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface SearchMyMedicationsVariables {
  search: string;
  limit: number;
  offset: number;
}
```
### Return Type
Recall that executing the `SearchMyMedications` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `SearchMyMedicationsData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `SearchMyMedications`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, searchMyMedications, SearchMyMedicationsVariables } from '@carepillrx/dataconnect';

// The `SearchMyMedications` query requires an argument of type `SearchMyMedicationsVariables`:
const searchMyMedicationsVars: SearchMyMedicationsVariables = {
  search: ..., 
  limit: ..., 
  offset: ..., 
};

// Call the `searchMyMedications()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await searchMyMedications(searchMyMedicationsVars);
// Variables can be defined inline as well.
const { data } = await searchMyMedications({ search: ..., limit: ..., offset: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await searchMyMedications(dataConnect, searchMyMedicationsVars);

console.log(data.medications);

// Or, you can use the `Promise` API.
searchMyMedications(searchMyMedicationsVars).then((response) => {
  const data = response.data;
  console.log(data.medications);
});
```

### Using `SearchMyMedications`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, searchMyMedicationsRef, SearchMyMedicationsVariables } from '@carepillrx/dataconnect';

// The `SearchMyMedications` query requires an argument of type `SearchMyMedicationsVariables`:
const searchMyMedicationsVars: SearchMyMedicationsVariables = {
  search: ..., 
  limit: ..., 
  offset: ..., 
};

// Call the `searchMyMedicationsRef()` function to get a reference to the query.
const ref = searchMyMedicationsRef(searchMyMedicationsVars);
// Variables can be defined inline as well.
const ref = searchMyMedicationsRef({ search: ..., limit: ..., offset: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = searchMyMedicationsRef(dataConnect, searchMyMedicationsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.medications);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.medications);
});
```

## GetMyMedication
You can execute the `GetMyMedication` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
getMyMedication(vars: GetMyMedicationVariables, options?: ExecuteQueryOptions): QueryPromise<GetMyMedicationData, GetMyMedicationVariables>;

interface GetMyMedicationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetMyMedicationVariables): QueryRef<GetMyMedicationData, GetMyMedicationVariables>;
}
export const getMyMedicationRef: GetMyMedicationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getMyMedication(dc: DataConnect, vars: GetMyMedicationVariables, options?: ExecuteQueryOptions): QueryPromise<GetMyMedicationData, GetMyMedicationVariables>;

interface GetMyMedicationRef {
  ...
  (dc: DataConnect, vars: GetMyMedicationVariables): QueryRef<GetMyMedicationData, GetMyMedicationVariables>;
}
export const getMyMedicationRef: GetMyMedicationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getMyMedicationRef:
```typescript
const name = getMyMedicationRef.operationName;
console.log(name);
```

### Variables
The `GetMyMedication` query requires an argument of type `GetMyMedicationVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetMyMedicationVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetMyMedication` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetMyMedicationData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetMyMedication`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getMyMedication, GetMyMedicationVariables } from '@carepillrx/dataconnect';

// The `GetMyMedication` query requires an argument of type `GetMyMedicationVariables`:
const getMyMedicationVars: GetMyMedicationVariables = {
  id: ..., 
};

// Call the `getMyMedication()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getMyMedication(getMyMedicationVars);
// Variables can be defined inline as well.
const { data } = await getMyMedication({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getMyMedication(dataConnect, getMyMedicationVars);

console.log(data.medications);

// Or, you can use the `Promise` API.
getMyMedication(getMyMedicationVars).then((response) => {
  const data = response.data;
  console.log(data.medications);
});
```

### Using `GetMyMedication`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getMyMedicationRef, GetMyMedicationVariables } from '@carepillrx/dataconnect';

// The `GetMyMedication` query requires an argument of type `GetMyMedicationVariables`:
const getMyMedicationVars: GetMyMedicationVariables = {
  id: ..., 
};

// Call the `getMyMedicationRef()` function to get a reference to the query.
const ref = getMyMedicationRef(getMyMedicationVars);
// Variables can be defined inline as well.
const ref = getMyMedicationRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getMyMedicationRef(dataConnect, getMyMedicationVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.medications);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.medications);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `carepillrx` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateMyMedication
You can execute the `CreateMyMedication` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
createMyMedication(vars: CreateMyMedicationVariables): MutationPromise<CreateMyMedicationData, CreateMyMedicationVariables>;

interface CreateMyMedicationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateMyMedicationVariables): MutationRef<CreateMyMedicationData, CreateMyMedicationVariables>;
}
export const createMyMedicationRef: CreateMyMedicationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createMyMedication(dc: DataConnect, vars: CreateMyMedicationVariables): MutationPromise<CreateMyMedicationData, CreateMyMedicationVariables>;

interface CreateMyMedicationRef {
  ...
  (dc: DataConnect, vars: CreateMyMedicationVariables): MutationRef<CreateMyMedicationData, CreateMyMedicationVariables>;
}
export const createMyMedicationRef: CreateMyMedicationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createMyMedicationRef:
```typescript
const name = createMyMedicationRef.operationName;
console.log(name);
```

### Variables
The `CreateMyMedication` mutation requires an argument of type `CreateMyMedicationVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateMyMedicationVariables {
  name: string;
  dosage: string;
  kind: MedicationKind;
  frequency: MedicationFrequency;
  notes?: string | null;
}
```
### Return Type
Recall that executing the `CreateMyMedication` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateMyMedicationData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateMyMedicationData {
  medication_insert: Medication_Key;
}
```
### Using `CreateMyMedication`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createMyMedication, CreateMyMedicationVariables } from '@carepillrx/dataconnect';

// The `CreateMyMedication` mutation requires an argument of type `CreateMyMedicationVariables`:
const createMyMedicationVars: CreateMyMedicationVariables = {
  name: ..., 
  dosage: ..., 
  kind: ..., 
  frequency: ..., 
  notes: ..., // optional
};

// Call the `createMyMedication()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createMyMedication(createMyMedicationVars);
// Variables can be defined inline as well.
const { data } = await createMyMedication({ name: ..., dosage: ..., kind: ..., frequency: ..., notes: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createMyMedication(dataConnect, createMyMedicationVars);

console.log(data.medication_insert);

// Or, you can use the `Promise` API.
createMyMedication(createMyMedicationVars).then((response) => {
  const data = response.data;
  console.log(data.medication_insert);
});
```

### Using `CreateMyMedication`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createMyMedicationRef, CreateMyMedicationVariables } from '@carepillrx/dataconnect';

// The `CreateMyMedication` mutation requires an argument of type `CreateMyMedicationVariables`:
const createMyMedicationVars: CreateMyMedicationVariables = {
  name: ..., 
  dosage: ..., 
  kind: ..., 
  frequency: ..., 
  notes: ..., // optional
};

// Call the `createMyMedicationRef()` function to get a reference to the mutation.
const ref = createMyMedicationRef(createMyMedicationVars);
// Variables can be defined inline as well.
const ref = createMyMedicationRef({ name: ..., dosage: ..., kind: ..., frequency: ..., notes: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createMyMedicationRef(dataConnect, createMyMedicationVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.medication_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.medication_insert);
});
```

## UpdateMyMedication
You can execute the `UpdateMyMedication` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
updateMyMedication(vars: UpdateMyMedicationVariables): MutationPromise<UpdateMyMedicationData, UpdateMyMedicationVariables>;

interface UpdateMyMedicationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateMyMedicationVariables): MutationRef<UpdateMyMedicationData, UpdateMyMedicationVariables>;
}
export const updateMyMedicationRef: UpdateMyMedicationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateMyMedication(dc: DataConnect, vars: UpdateMyMedicationVariables): MutationPromise<UpdateMyMedicationData, UpdateMyMedicationVariables>;

interface UpdateMyMedicationRef {
  ...
  (dc: DataConnect, vars: UpdateMyMedicationVariables): MutationRef<UpdateMyMedicationData, UpdateMyMedicationVariables>;
}
export const updateMyMedicationRef: UpdateMyMedicationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateMyMedicationRef:
```typescript
const name = updateMyMedicationRef.operationName;
console.log(name);
```

### Variables
The `UpdateMyMedication` mutation requires an argument of type `UpdateMyMedicationVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateMyMedicationVariables {
  id: UUIDString;
  name: string;
  dosage: string;
  kind: MedicationKind;
  frequency: MedicationFrequency;
  notes?: string | null;
}
```
### Return Type
Recall that executing the `UpdateMyMedication` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateMyMedicationData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateMyMedicationData {
  medication_update?: Medication_Key | null;
}
```
### Using `UpdateMyMedication`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateMyMedication, UpdateMyMedicationVariables } from '@carepillrx/dataconnect';

// The `UpdateMyMedication` mutation requires an argument of type `UpdateMyMedicationVariables`:
const updateMyMedicationVars: UpdateMyMedicationVariables = {
  id: ..., 
  name: ..., 
  dosage: ..., 
  kind: ..., 
  frequency: ..., 
  notes: ..., // optional
};

// Call the `updateMyMedication()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateMyMedication(updateMyMedicationVars);
// Variables can be defined inline as well.
const { data } = await updateMyMedication({ id: ..., name: ..., dosage: ..., kind: ..., frequency: ..., notes: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateMyMedication(dataConnect, updateMyMedicationVars);

console.log(data.medication_update);

// Or, you can use the `Promise` API.
updateMyMedication(updateMyMedicationVars).then((response) => {
  const data = response.data;
  console.log(data.medication_update);
});
```

### Using `UpdateMyMedication`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateMyMedicationRef, UpdateMyMedicationVariables } from '@carepillrx/dataconnect';

// The `UpdateMyMedication` mutation requires an argument of type `UpdateMyMedicationVariables`:
const updateMyMedicationVars: UpdateMyMedicationVariables = {
  id: ..., 
  name: ..., 
  dosage: ..., 
  kind: ..., 
  frequency: ..., 
  notes: ..., // optional
};

// Call the `updateMyMedicationRef()` function to get a reference to the mutation.
const ref = updateMyMedicationRef(updateMyMedicationVars);
// Variables can be defined inline as well.
const ref = updateMyMedicationRef({ id: ..., name: ..., dosage: ..., kind: ..., frequency: ..., notes: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateMyMedicationRef(dataConnect, updateMyMedicationVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.medication_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.medication_update);
});
```

## DeleteMyMedication
You can execute the `DeleteMyMedication` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect/index.d.ts](./index.d.ts):
```typescript
deleteMyMedication(vars: DeleteMyMedicationVariables): MutationPromise<DeleteMyMedicationData, DeleteMyMedicationVariables>;

interface DeleteMyMedicationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteMyMedicationVariables): MutationRef<DeleteMyMedicationData, DeleteMyMedicationVariables>;
}
export const deleteMyMedicationRef: DeleteMyMedicationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteMyMedication(dc: DataConnect, vars: DeleteMyMedicationVariables): MutationPromise<DeleteMyMedicationData, DeleteMyMedicationVariables>;

interface DeleteMyMedicationRef {
  ...
  (dc: DataConnect, vars: DeleteMyMedicationVariables): MutationRef<DeleteMyMedicationData, DeleteMyMedicationVariables>;
}
export const deleteMyMedicationRef: DeleteMyMedicationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteMyMedicationRef:
```typescript
const name = deleteMyMedicationRef.operationName;
console.log(name);
```

### Variables
The `DeleteMyMedication` mutation requires an argument of type `DeleteMyMedicationVariables`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteMyMedicationVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteMyMedication` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteMyMedicationData`, which is defined in [dataconnect/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteMyMedicationData {
  medication_delete?: Medication_Key | null;
}
```
### Using `DeleteMyMedication`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteMyMedication, DeleteMyMedicationVariables } from '@carepillrx/dataconnect';

// The `DeleteMyMedication` mutation requires an argument of type `DeleteMyMedicationVariables`:
const deleteMyMedicationVars: DeleteMyMedicationVariables = {
  id: ..., 
};

// Call the `deleteMyMedication()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteMyMedication(deleteMyMedicationVars);
// Variables can be defined inline as well.
const { data } = await deleteMyMedication({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteMyMedication(dataConnect, deleteMyMedicationVars);

console.log(data.medication_delete);

// Or, you can use the `Promise` API.
deleteMyMedication(deleteMyMedicationVars).then((response) => {
  const data = response.data;
  console.log(data.medication_delete);
});
```

### Using `DeleteMyMedication`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteMyMedicationRef, DeleteMyMedicationVariables } from '@carepillrx/dataconnect';

// The `DeleteMyMedication` mutation requires an argument of type `DeleteMyMedicationVariables`:
const deleteMyMedicationVars: DeleteMyMedicationVariables = {
  id: ..., 
};

// Call the `deleteMyMedicationRef()` function to get a reference to the mutation.
const ref = deleteMyMedicationRef(deleteMyMedicationVars);
// Variables can be defined inline as well.
const ref = deleteMyMedicationRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteMyMedicationRef(dataConnect, deleteMyMedicationVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.medication_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.medication_delete);
});
```

