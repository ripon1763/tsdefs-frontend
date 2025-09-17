// src/EmployeeList.jsx
import { List, Datagrid, TextField, ReferenceField } from 'react-admin';

export const EmployeeList = (props) => (
    <List {...props}>
        <Datagrid rowClick="edit">
            <TextField source="name" />
            <TextField source="email" />
            <ReferenceField source="role_id" reference="roles">
                <TextField source="name" />
            </ReferenceField>
            <TextField source="department" />
        </Datagrid>
    </List>
);
