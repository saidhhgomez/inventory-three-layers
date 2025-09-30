const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const axios = require('axios');
let jwtToken = "";

const app = express();
const PORT = 1808;

app.use(cors());
app.use(bodyParser.json());

// Sirve archivos estáticos en carpeta 'public'
app.use(express.static("public"));

const BASE_URL = 'http://localhost:8080/rest-producto-api/api';
const API_URL_PRODUCTOS = `${BASE_URL}/productos`;
const API_URL_LOGIN = `${BASE_URL}/usuarios/login`;
const API_URL_REGISTRO = `${BASE_URL}/usuarios/registrar`;

// Ruta para obtener todos los productos desde tu backend en Java
app.get('/cliente/productos', async (req, res) => {
    try {
        const response = await axios.get(API_URL_PRODUCTOS, {
            headers: {
                Authorization: `Bearer ${jwtToken}`
            }
        });
        res.json(response.data);
    } catch (err) {
        res.status(500).json({ error: 'Error al obtener productos' });
    }
});

// Ruta para obtener un producto por su ID
app.get('/cliente/productos/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const response = await axios.get(`${API_URL_PRODUCTOS}/${id}`, {
            headers: {
                Authorization: `Bearer ${jwtToken}`
            }
        });
        res.json(response.data);
    } catch (err) {
        res.status(404).json({ error: 'Producto no encontrado' });
    }
});

// Ruta para agregar un nuevo producto
app.post('/cliente/productos', async (req, res) => {
    try {
        await axios.post(API_URL_PRODUCTOS, req.body, {
            headers: {
                Authorization: `Bearer ${jwtToken}`
            }
        });
        res.status(201).json({ mensaje: 'Producto agregado con éxito' });
    } catch (err) {
        res.status(500).json({ error: 'Error al agregar producto' });
    }
});

// Ruta para editar un producto
app.put('/cliente/productos/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await axios.put(`${API_URL_PRODUCTOS}/${id}`, req.body, {
            headers: {
                Authorization: `Bearer ${jwtToken}`
            }
        });
        res.json({ mensaje: 'Producto actualizado correctamente' });
    } catch (err) {
        res.status(500).json({ error: 'Error al actualizar producto' });
    }
});

// Ruta para eliminar un producto
app.delete('/cliente/productos/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await axios.delete(`${API_URL_PRODUCTOS}/${id}`, {
            headers: {
                Authorization: `Bearer ${jwtToken}`
            }
        });
        res.json({ mensaje: 'Producto eliminado con éxito' });
    } catch (err) {
        res.status(500).json({ error: 'Error al eliminar producto' });
    }
});

// Ruta para credenciales del login
app.post('/cliente/login', async (req, res) => {
    try {
        const response = await axios.post(API_URL_LOGIN, req.body);
        jwtToken = response.data; // almacenamos el token
        res.status(200).json({ token: jwtToken });
    } catch (err) {
        res.status(401).json({ error: 'Credenciales inválidas' });
    }
});

// Ruta para agregar un nuevo usuario
app.post('/cliente/registrar', async (req, res) => {
  try {
    const response = await axios.post(API_URL_REGISTRO, req.body);
    res.status(response.status).send(response.data);
  } catch (error) {
    if (error.response) {
      res.status(error.response.status).send(error.response.data);
    } else {
      res.status(500).send("Error al conectar con el servidor");
    }
  }
});

app.listen(PORT, () => {
    console.log(`Cliente Node.js corriendo en http://localhost:${PORT}`);
});