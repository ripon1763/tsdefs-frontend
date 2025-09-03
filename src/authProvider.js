import axios from 'axios';

const authProvider = {
    login: async ({ username, password }) => {
        try {
            const response = await axios.post('http://localhost:8080/api/v1/auth/login', {
                email: username,
                password
            });

            console.log('Login response:', response.data);

            if (response.data.status === 'success') {
                const { token, name } = response.data.data;
                localStorage.setItem('token', token);
                localStorage.setItem('username', name);
                return Promise.resolve();
            } else {
                return Promise.reject(new Error('Invalid credentials'));
            }
        } catch (error) {
            return Promise.reject(error);
        }
    },
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        return Promise.resolve();
    },
    checkAuth: () => localStorage.getItem('token') ? Promise.resolve() : Promise.reject(),
    checkError: () => Promise.resolve(),
    getPermissions: () => Promise.resolve(),
};

export default authProvider;
