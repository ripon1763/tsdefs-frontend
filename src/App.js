import * as React from 'react';
import { Admin, Resource, List, Datagrid, TextField, ReferenceField } from 'react-admin';
import authProvider from './authProvider';
import dataProvider from './dataProvider';

const EmployeeList = () => (
    <List resource="employees" title="Employees">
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

const App = () => (
    <Admin authProvider={authProvider} dataProvider={dataProvider}>
        <Resource name="employees" list={EmployeeList} />
        <Resource name="roles" />
    </Admin>
);

export default App;
