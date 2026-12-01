# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.





## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { listMyMedications, searchMyMedications, getMyMedication, createMyMedication, updateMyMedication, deleteMyMedication } from '@carepillrx/dataconnect';


// Operation ListMyMedications:  For variables, look at type ListMyMedicationsVars in ../index.d.ts
const { data } = await ListMyMedications(dataConnect, listMyMedicationsVars);

// Operation SearchMyMedications:  For variables, look at type SearchMyMedicationsVars in ../index.d.ts
const { data } = await SearchMyMedications(dataConnect, searchMyMedicationsVars);

// Operation GetMyMedication:  For variables, look at type GetMyMedicationVars in ../index.d.ts
const { data } = await GetMyMedication(dataConnect, getMyMedicationVars);

// Operation CreateMyMedication:  For variables, look at type CreateMyMedicationVars in ../index.d.ts
const { data } = await CreateMyMedication(dataConnect, createMyMedicationVars);

// Operation UpdateMyMedication:  For variables, look at type UpdateMyMedicationVars in ../index.d.ts
const { data } = await UpdateMyMedication(dataConnect, updateMyMedicationVars);

// Operation DeleteMyMedication:  For variables, look at type DeleteMyMedicationVars in ../index.d.ts
const { data } = await DeleteMyMedication(dataConnect, deleteMyMedicationVars);


```