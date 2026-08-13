package com.eventsphere.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.eventsphere.dto.ApiResponse;
import com.eventsphere.dto.AuthResponseDTO;
import com.eventsphere.dto.ForgotPasswordRequestDTO;
import com.eventsphere.dto.JwtDTO;
import com.eventsphere.dto.LoginRequestDTO;
import com.eventsphere.dto.RegisterReq;
import com.eventsphere.dto.ResetPasswordReq;
import com.eventsphere.dto.UserProfileRes;
import com.eventsphere.entities.User;
import com.eventsphere.security.JwtUtils;
import com.eventsphere.service.AuthService;

import jakarta.validation.Valid;
import lombok.AllArgsConstructor;

@RestController
@CrossOrigin(origins = { "http://localhost:5173", "http://localhost:3000" })
@RequestMapping("/api/auth")
@AllArgsConstructor
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtUtils jwtUtils;
    private final AuthService authService;
    private final com.eventsphere.service.EmailService emailService;

    @PostMapping("/login")
    public ResponseEntity<AuthResponseDTO> login(@RequestBody LoginRequestDTO dto) {

        System.out.println("Login Request : " + dto);

        UsernamePasswordAuthenticationToken authToken =
                new UsernamePasswordAuthenticationToken(
                        dto.getEmail(),
                        dto.getPassword());

        Authentication fullyAuthenticated =
                authenticationManager.authenticate(authToken);

        User user = (User) fullyAuthenticated.getPrincipal();

        String jwt = jwtUtils.generateToken(fullyAuthenticated);

        // Dynamically trigger login notification email to currently authenticated user
        try {
            emailService.sendLoginNotificationEmail(user.getEmail(), user.getFullName());
        } catch (Exception e) {
            System.err.println("Login email trigger notice: " + e.getMessage());
        }

        AuthResponseDTO res = new AuthResponseDTO(
                user.getId(),
                user.getEmail(),
                user.getFullName(),
                user.getRole().name(),
                jwt);

        return ResponseEntity.ok(res);
    }

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<?>> register(
            @RequestBody @Valid RegisterReq dto) {

        authService.register(dto);

        return ResponseEntity.ok(
                new ApiResponse<>(true, null, "Registered successfully"));
    }

    @PreAuthorize("isAuthenticated()")
    @GetMapping("/me")
    public ResponseEntity<?> me(Authentication authentication) {

        JwtDTO jwtDTO = (JwtDTO) authentication.getPrincipal();

        UserProfileRes profile =
                authService.getUserProfile(jwtDTO.getEmail());

        return ResponseEntity.ok(
                new ApiResponse<>(true, profile, "Profile fetched"));
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<ApiResponse<Void>> forgotPassword(
            @RequestBody @Valid ForgotPasswordRequestDTO dto) {

        authService.forgotPassword(dto.getEmail());

        return ResponseEntity.ok(
                new ApiResponse<>(true, null,
                        "Reset link sent to your email"));
    }

    @PostMapping("/reset-password")
    public ResponseEntity<ApiResponse<Void>> resetPassword(
            @RequestBody @Valid ResetPasswordReq dto) {

        authService.resetPassword(
                dto.getToken(),
                dto.getNewPassword());

        return ResponseEntity.ok(
                new ApiResponse<>(true, null,
                        "Password reset successful"));
    }
}