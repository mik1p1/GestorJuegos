package com.tarea.videogames.controller;

import com.tarea.videogames.dto.LoginRequest;
import com.tarea.videogames.dto.LoginResponse;
import com.tarea.videogames.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    //@PostMapping indica que esta ruta acepta peticiones POST
    //recibe usuario y contraseña, lo registra y devuelve 200 ok
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody LoginRequest request) {
        authService.register(request);
        return ResponseEntity.ok("usuario registrado");
    }

    //recibe usuario y contraseña, valida y devuelve el token jwt
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest request) {
        LoginResponse response = authService.login(request);
        return ResponseEntity.ok(response);
    }
}