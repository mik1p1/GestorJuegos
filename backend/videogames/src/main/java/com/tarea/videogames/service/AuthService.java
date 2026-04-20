package com.tarea.videogames.service;

import com.tarea.videogames.dto.LoginRequest;
import com.tarea.videogames.dto.LoginResponse;
import com.tarea.videogames.model.User;
import com.tarea.videogames.repository.UserRepository;
import com.tarea.videogames.security.JwtUtil;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

//esta clase gestiona el registro y el login de usuarios
@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    //registra un usuario nuevo en la base de datos
    //encripta la contraseña antes de guardarla
    public User register(LoginRequest request) {
        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        return userRepository.save(user);
    }

    //comprueba usuario y contraseña y devuelve un token si son correctos
    public LoginResponse login(LoginRequest request) {
        //busca el usuario en la base de datos
        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("usuario no encontrado"));

        //compara la contraseña enviada con la encriptada en la base de datos
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("contraseña incorrecta");
        }


        String token = jwtUtil.generateToken(user.getUsername());
        return new LoginResponse(token, user.getUsername());
    }
}