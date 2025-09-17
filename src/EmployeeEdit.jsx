// src/EmployeeEdit.jsx
import { Edit, SimpleForm, TextInput, ReferenceInput, SelectInput } from 'react-admin';

export const EmployeeEdit = (props) => (
    <Edit {...props}>
        <SimpleForm>
            <TextInput source="name" />
            <TextInput source="email" />
            <ReferenceInput source="role_id" reference="roles">
                <SelectInput optionText="name" />
            </ReferenceInput>
            <TextInput source="department" />
        </SimpleForm>
    </Edit>
);
