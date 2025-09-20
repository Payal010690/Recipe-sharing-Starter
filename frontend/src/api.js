import axios from 'axios';
const api = axios.create({ baseURL: '/' }); // proxy configured in package.json
export default api;
