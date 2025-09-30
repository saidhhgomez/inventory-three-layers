package com.ejemplo.resource;

import java.util.List;

import javax.ws.rs.*;
import javax.ws.rs.core.*;
import javax.ws.rs.core.Context;
import javax.servlet.http.HttpServletRequest;

import com.ejemplo.model.Producto;
import com.ejemplo.service.ProductoService;

@Path("/productos")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class ProductoResource {

    private ProductoService servicio = new ProductoService();

    @GET
    public Response obtenerTodos() {
        List<Producto> productos = servicio.obtenerTodos();
        return Response.ok(productos).build();
    }

    @GET
    @Path("/{id}")
    public Response obtenerPorId(@PathParam("id") int id, @Context HttpServletRequest request) {
        String ipCliente = request.getRemoteAddr();
        System.out.println("🔎 Solicitud de producto ID " + id + " desde IP: " + ipCliente);

        Producto producto = servicio.obtenerPorId(id);
        if (producto == null) {
            return Response.status(Response.Status.NOT_FOUND)
                    .entity("Producto no encontrado con ID: " + id)
                    .build();
        }

        return Response.ok(producto).build();
    }

    @POST
    public Response agregar(Producto p, @Context UriInfo uriInfo, @Context HttpServletRequest request) {
        String ipCliente = request.getRemoteAddr();

        System.out.println("🛜 Petición POST desde IP: " + ipCliente);
        System.out.println("📥 Producto recibido:");
        System.out.println("Nombre: " + p.getNombre());
        System.out.println("Precio: " + p.getPrecio());
        System.out.println("Stock: " + p.getStock());

        servicio.agregar(p);
        System.out.println("✅ Producto enviado al servicio para insertar en base de datos \n"
        		+ "------------------------------------------------------------------------------");

        UriBuilder builder = uriInfo.getAbsolutePathBuilder();
        builder.path(Integer.toString(p.getId()));
        return Response.created(builder.build()).entity(p).build();
    }
    
    @PUT
    @Path("/{id}")
    public Response actualizar(@PathParam("id") int id, Producto p) {
        p.setId(id); // Asegurarse que el ID del path se use
        boolean actualizado = servicio.actualizar(p);

        if (actualizado) {
            return Response.ok().entity("Producto actualizado correctamente").build();
        } else {
            return Response.status(Response.Status.NOT_FOUND)
                    .entity("No se encontró el producto con ID: " + id)
                    .build();
        }
    }

    @DELETE
    @Path("/{id}")
    public Response eliminar(@PathParam("id") int id) {
        boolean eliminado = servicio.eliminar(id);

        if (eliminado) {
            return Response.ok().entity("Producto eliminado con éxito").build();
        } else {
            return Response.status(Response.Status.NOT_FOUND)
                    .entity("No se encontró el producto con ID: " + id)
                    .build();
        }
    }

}
