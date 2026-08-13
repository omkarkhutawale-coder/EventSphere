package com.eventsphere.security;

import java.util.Date;
import java.util.Map;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;

import com.eventsphere.entities.User;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import jakarta.annotation.PostConstruct;
import lombok.NoArgsConstructor;

@Component
@NoArgsConstructor
public class JwtUtils {

	/*
	 * Reads the secret key and expiration time from application.properties
	 */

	@Value("${jwt.secret.key}")
	private String secretKey;

	@Value("${jwt.expiration.time}")
	private long expTime;

	// Symmetric Secret Key used for signing and validating JWT
	private SecretKey key;

	/*
	 * This method is executed automatically once after the bean is created.
	 * It converts the String secret key into a SecretKey object.
	 */
	@PostConstruct
	public void myInit() {

		key = Keys.hmacShaKeyFor(secretKey.getBytes());

		System.out.println("JWT Secret Key Initialized Successfully...");
	}

	/*
	 * Generates a Signed JWT Token
	 */
	public String generateToken(Authentication fullyAuth) {

		User userDetails = (User) fullyAuth.getPrincipal();

		Date now = new Date();

		Date expDate = new Date(now.getTime() + expTime);

		return Jwts.builder()

				.subject(userDetails.getEmail())

				.issuedAt(now)

				.expiration(expDate)

				.claims(Map.of(
						"userId", userDetails.getId(),
						"role", userDetails.getRole().name()))

				.signWith(key)

				.compact();
	}

	/*
	 * Validates JWT Token and returns its Claims
	 */
	public Claims validateToken(String jwt) {

		return Jwts.parser()

				.verifyWith(key)

				.build()

				.parseSignedClaims(jwt)

				.getPayload();
	}

}