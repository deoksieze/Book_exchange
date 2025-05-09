package com.example.FinalProject.util;

import com.example.FinalProject.entity.model.Role;
import com.example.FinalProject.exception.UnauthorizedException;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import org.springframework.stereotype.Component;

@Component
public class JwtUtil {

//    @Value("${jwt.secret}")
    private final String jwtSecret = "53f1b8199f16148f085103e30346f431c84c89b974008841c17137ac9795d4da";

    public Claims parsToken(String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            throw new UnauthorizedException("Missing or invalid token");
        }

        String token = authHeader.substring(7);

        try {
            return Jwts.parserBuilder()
                    .setSigningKey(jwtSecret.getBytes())
                    .build()
                    .parseClaimsJws(token)
                    .getBody();
        } catch (JwtException e) {
            throw new UnauthorizedException("Invalid token");
        }
    }

    public Long extractUserId(Claims claims) {
        return ((Number) claims.get("user_id")).longValue();
    }

    public Role extractRole(Claims claims) {
        return Role.valueOf(claims.get("role", String.class));
    }


}
