import express from 'express';
import axios from 'axios';
import client from './client.js';

const app = express();

app.get('/', async (req, res) => {
    const cachedTodos = await client.get('todos');
    if (cachedTodos) {
        return res.json(JSON.parse(cachedTodos));
    }

    const { data } = await axios.get('https://jsonplaceholder.typicode.com/todos');
    await client.set('todos', JSON.stringify(data), { EX: 20 });
    return res.json(data);
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
