package com.ejemplo.config;

import java.util.HashSet;
import java.util.Set;

import javax.ws.rs.ApplicationPath;
import javax.ws.rs.core.Application;

@ApplicationPath("/api")
public class AppConfig extends Application{
	
	@Override
    public Set<Class<?>> getClasses() {
        Set<Class<?>> resources = new HashSet<>();
        resources.add(com.ejemplo.resource.ProductoResource.class);
        resources.add(com.ejemplo.resource.UsuarioResource.class);
        resources.add(com.ejemplo.config.JwtFilter.class); // ← Agrega el filtro
        return resources;
    }	
}
