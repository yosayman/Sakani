package com.sakani.identity.infrastructure.adapter.out.security;

import com.sakani.identity.application.port.out.TokenProviderPort;
import com.sakani.identity.domain.model.User;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

@Component
public class TokenProviderAdapter implements TokenProviderPort {

    // مفتاح سري لتوقيع التوكن (من الأفضل يكون فـ application.properties مستقبلاً)
    private final String JWT_SECRET = "mySecretKeyForJwtSigningThatIsLongEnoughToAvoidAnyErrors123456789";
    private final long JWT_EXPIRATION = 86400000; // يوم واحد بالمللي ثانية

    private SecretKey getSigningKey() {
        return Keys.hmacShaKeyFor(JWT_SECRET.getBytes(StandardCharsets.UTF_8));
    }

    @Override
    public String generateToken(User user) {
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + JWT_EXPIRATION);

        return Jwts.builder()
                .subject(user.getEmail())
                .claim("id", user.getId())
                .claim("role", user.getRole().name())
                .issuedAt(now)
                .expiration(expiryDate)
                .signWith(getSigningKey())
                .compact();
    }
}