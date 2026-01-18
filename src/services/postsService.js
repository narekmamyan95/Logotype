import api from './api';
import { POSTS_ENDPOINT } from '../utils/constants';

const postsService = {
    getPosts: async () => {
        const response = await api.get(POSTS_ENDPOINT);
        return response.data;
    },
};

export default postsService;
