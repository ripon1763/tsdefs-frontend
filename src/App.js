import { Admin, Resource } from "react-admin";
import authProvider from "./authProvider";
import dataProvider from "./dataProvider";
import LoginPage from "./LoginPage";
import { EmployeeList } from "./EmployeeList";
import { EmployeeEdit } from "./EmployeeEdit"; // <-- import

const App = () => (
  <Admin
    authProvider={authProvider}
    dataProvider={dataProvider}
    loginPage={LoginPage}
  >
    <Resource name="employees" list={EmployeeList} edit={EmployeeEdit} />
    <Resource name="roles" />
  </Admin>
);

export default App;
