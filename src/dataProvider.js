// src/dataProvider.js
import axios from 'axios';

const apiUrl = 'http://localhost:8080/api/v1';

const dataProvider = {
    getList: async (resource, params) => {
        try {
            const { page, perPage } = params.pagination;
            const { field, order } = params.sort;

            const response = await axios.get(`${apiUrl}/${resource}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
                withCredentials: true,
                params: {
                    page,
                    perPage,
                    sortField: field,
                    sortOrder: order.toUpperCase(),
                },
            });

            let data = [];
            if (resource === 'employees') {
                data = response.data.data.map(emp => ({
                    ...emp,
                    id: emp.employee_id, // map employee_id → id
                }));
            } else if (resource === 'roles') {
                data = response.data.data.map(role => ({
                    ...role,
                    id: role.role_id, // map role_id → id
                }));
            }

            // total should come from backend for proper pagination
            const total = response.data.total || data.length;

            return { data, total };
        } catch (error) {
            console.error(`Error fetching ${resource} list:`, error);
            throw error;
        }
   },

    // ===== Get One =====
    getOne: async (resource, params) => {
        try {
            const response = await axios.get(`${apiUrl}/${resource}/${params.id}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            });

            let data;
            if (resource === 'employees') {
                data = { ...response.data.data, id: response.data.data.employee_id };
            } else if (resource === 'roles') {
                data = { ...response.data.data, id: response.data.data.role_id };
            }

            return { data };
        } catch (error) {
            console.error(`Error fetching ${resource} with id ${params.id}:`, error);
            throw error;
        }
    },

    // ===== Get Many =====
    getMany: async (resource, params) => {
        try {
            const response = await axios.get(`${apiUrl}/${resource}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            });

            let data;
            if (resource === 'employees') {
                data = response.data.data
                    .filter(item => params.ids.includes(item.employee_id))
                    .map(item => ({ ...item, id: item.employee_id }));
            } else if (resource === 'roles') {
                data = response.data.data
                    .filter(item => params.ids.includes(item.role_id))
                    .map(item => ({ ...item, id: item.role_id }));
            }

            return { data };
        } catch (error) {
            console.error(`Error fetching many ${resource}:`, error);
            throw error;
        }
    },

    // ===== Create (optional) =====
    create: async (resource, params) => {
        try {
            const response = await axios.post(`${apiUrl}/${resource}`, params.data, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            });

            let data;
            if (resource === 'employees') {
                data = { ...response.data.data, id: response.data.data.employee_id };
            } else if (resource === 'roles') {
                data = { ...response.data.data, id: response.data.data.role_id };
            }

            return { data };
        } catch (error) {
            console.error(`Error creating ${resource}:`, error);
            throw error;
        }
    },

    // ===== Update (optional) =====
    update: async (resource, params) => {
        try {
            const response = await axios.put(
                `${apiUrl}/${resource}/${params.id}`,
                params.data,
                {
                    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
                }
            );

            let data;
            if (resource === 'employees') {
                data = { ...response.data.data, id: response.data.data.employee_id };
            } else if (resource === 'roles') {
                data = { ...response.data.data, id: response.data.data.role_id };
            }

            return { data };
        } catch (error) {
            let message = "Unknown error";

            if (error.response && error.response.data) {
                message = error.response.data.error || JSON.stringify(error.response.data);
            } else if (error.message) {
                message = error.message;
            }

            throw new Error(message);
        }
    },

    // ===== Delete (optional) =====
    delete: async (resource, params) => {
        try {
            await axios.delete(`${apiUrl}/${resource}/${params.id}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            });

            return { data: { id: params.id } };
        } catch (error) {
            let message = "Unknown error";

            if (error.response && error.response.data) {
                message = error.response.data.error || JSON.stringify(error.response.data);
            } else if (error.message) {
                message = error.message;
            }

            throw new Error(message);
        }
    },
    deleteMany: async (resource, params) => {
        try {
            await Promise.all(
                params.ids.map(id =>
                    axios.delete(`${apiUrl}/${resource}/${id}`, {
                        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
                    })
                )
            );

            return { data: params.ids }; // successful deletion
        } catch (error) {
            let message = "Unknown error";

            // check if backend sent a proper error response
            if (error.response && error.response.data) {
                // backend might send { error: "insufficient permission" }
                message = error.response.data.error || JSON.stringify(error.response.data);
            } else if (error.message) {
                message = error.message;
            }

            // React-Admin will show this message as a notification
            throw new Error(message);
        }
    }
};

export default dataProvider;
