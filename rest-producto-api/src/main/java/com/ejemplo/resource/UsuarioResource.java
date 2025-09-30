package com.ejemplo.resource;

import javax.ws.rs.*;
import javax.ws.rs.core.*;

import com.ejemplo.config.JwtUtil;
import com.ejemplo.model.Usuario;
import com.ejemplo.service.UsuarioService;

@Path("/usuarios")
@Produces(MediaType.APPLICATION_JSON) // o APPLICATION_JSON si quieres devolver objetos
@Consumes(MediaType.APPLICATION_JSON)
public class UsuarioResource {

    private UsuarioService usuarioService = new UsuarioService();

    @POST
    @Path("/registrar")
    public Response registrarUsuario(Usuario usuario) {
        boolean registrado = usuarioService.registrar(usuario.getUsuario(), usuario.getPassword());

        if (registrado) {
            return Response.status(Response.Status.CREATED)
                    .entity("✅ Usuario registrado correctamente.")
                    .build();
        } else {
            return Response.status(Response.Status.CONFLICT)
                    .entity("⚠️ El usuario ya existe.")
                    .build();
        }
    }

    @POST
    @Path("/login")
    public Response loginUsuario(Usuario usuario) {
        boolean loginExitoso = usuarioService.login(usuario.getUsuario(), usuario.getPassword());

        if (loginExitoso) {
            String token = JwtUtil.generarToken(usuario.getUsuario());
            return Response.ok(token).build(); // Devuelve el token al cliente
        } else {
            return Response.status(Response.Status.UNAUTHORIZED)
                    .entity("❌ Credenciales inválidas.")
                    .build();
        }
    }
}
