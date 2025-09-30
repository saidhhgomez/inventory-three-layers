package com.ejemplo.config;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;

import java.security.Key;
import java.util.Date;

public class JwtUtil {

    // Clave secreta de al menos 256 bits
    private static final Key key = Keys.hmacShaKeyFor("CLAVE_SECRETA_SUPER_SEGURA_1234567890ABCDEF".getBytes());

    private static final long EXPIRACION = 3600000; // 1 hora

    public static String generarToken(String username) {
        return Jwts.builder()
                .setSubject(username)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + EXPIRACION))
                .signWith(key)
                .compact();
    }

    public static String validarToken(String token) {
        try {
            Jws<Claims> claims = Jwts.parserBuilder()
                    .setSigningKey(key)
                    .build()
                    .parseClaimsJws(token);
            return claims.getBody().getSubject(); // retorna el username
        } catch (JwtException e) {
            return null;
        }
    }
}
