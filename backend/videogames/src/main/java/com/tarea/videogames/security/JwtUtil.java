package com.tarea.videogames.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.util.Date;

//esta clase se encarga de generar y validar tokens jwt
@Component
public class JwtUtil {

    //clave secreta para firmar los tokens
    private static final String SECRET = "clavelarrаparaquefuncionebien1234567890";

    //tiempo de expiracion del token 24 horas en milisegundos
    private static final long EXPIRATION = 86400000;

    //genera la clave a partir del string secreto
    private SecretKey getKey() {
        return Keys.hmacShaKeyFor(SECRET.getBytes());
    }

    //genera un token jwt con el nombre de usuario como sujeto
    public String generateToken(String username) {
        return Jwts.builder()
                .subject(username)
                .issuedAt(new Date())
                .expiration(new Date(System.currentTimeMillis() + EXPIRATION))
                .signWith(getKey())
                .compact();
    }

    //extrae el nombre de usuario del token
    public String extractUsername(String token) {
        return getClaims(token).getSubject();
    }

    //comprueba si el token es valido y no ha expirado
    public boolean isTokenValid(String token) {
        try {
            Claims claims = getClaims(token);
            return !claims.getExpiration().before(new Date());
        } catch (Exception e) {
            return false;
        }
    }

    //extrae todos los datos internos del token
    private Claims getClaims(String token) {
        return Jwts.parser()
                .verifyWith(getKey())
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }
}