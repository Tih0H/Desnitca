import axios from 'axios';

export const URL = process.env.NEXT_PUBLIC_API_24_DESNICA01__BASE_URL;
const instance = axios.create({
	baseURL: `${URL}`,
	headers: {
		Accept: 'application/json',
		'Content-Type': 'application/json',
		'ngrok-skip-browser-warning': 'true'
	}
});

export default instance;
