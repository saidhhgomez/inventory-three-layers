package com.ejemplo.service;

import org.springframework.security.crypto.bcrypt.BCrypt;
import com.ejemplo.dao.UsuarioDAO;
import com.ejemplo.model.Usuario;

public class UsuarioService {

    private UsuarioDAO usuarioDAO = new UsuarioDAO();

    // REGISTRAR USUARIO CON CONTRASEÑA ENCRIPTADA
    public boolean registrar(String username, String passwordPlano) {
        // Verificar si ya existe el usuario
        if (usuarioDAO.obtenerPorUsername(username) != null) {
            return false; // ya existe
        }

        // Encriptar contraseña
        String hash = BCrypt.hashpw(passwordPlano, BCrypt.gensalt());

        Usuario nuevo = new Usuario();
        nuevo.setUsuario(username);
        nuevo.setPassword(hash);

        return usuarioDAO.registrarUsuario(nuevo);
    }

    // VALIDAR LOGIN
    public boolean login(String username, String passwordPlano) {
        Usuario usuario = usuarioDAO.obtenerPorUsername(username);

        if (usuario != null) {
            // Comparamos la contraseña ingresada con el hash almacenado
            return BCrypt.checkpw(passwordPlano, usuario.getPassword());
        }

        return false;
    }
}
