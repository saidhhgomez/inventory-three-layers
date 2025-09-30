package com.ejemplo.service;

import java.util.List;

import com.ejemplo.dao.ProductoDAO;
import com.ejemplo.model.Producto;

public class ProductoService {

    private ProductoDAO productoDAO = new ProductoDAO();

    public List<Producto> obtenerTodos() {
        return productoDAO.obtenerTodos();
    }

    public Producto obtenerPorId(int id) {
        return productoDAO.obtenerPorId(id);
    }

    public void agregar(Producto producto) {
        int id = productoDAO.insertar(producto);
        producto.setId(id);  // Muy importante para que el recurso creado tenga el ID correcto
    }
    
    public boolean actualizar(Producto producto) {
        return productoDAO.actualizar(producto);
    }

    public boolean eliminar(int id) {
        return productoDAO.eliminar(id);
    }
}