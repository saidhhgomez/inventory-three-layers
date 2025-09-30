package com.ejemplo.config;

import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.Provider;
import javax.ws.rs.core.Response;
import javax.ws.rs.Priorities;
import javax.annotation.Priority;

@Provider
@Priority(Priorities.AUTHENTICATION)
public class JwtFilter implements ContainerRequestFilter {

    @Override
    public void filter(ContainerRequestContext requestContext) {
        String path = requestContext.getUriInfo().getPath();

        // Permitimos libremente /usuarios/*
        if (path.startsWith("usuarios")) return;

        // Esperamos el token en el header Authorization: Bearer <token>
        String authHeader = requestContext.getHeaderString("Authorization");

        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring("Bearer ".length());
            String usuario = JwtUtil.validarToken(token);

            if (usuario != null) {
                return; // token válido → dejamos pasar
            }
        }

        // Si llega aquí, está denegado
        requestContext.abortWith(
            Response.status(Response.Status.UNAUTHORIZED)
                    .entity("⚠️ Acceso denegado: token inválido o ausente.")
                    .build()
        );
    }
}
