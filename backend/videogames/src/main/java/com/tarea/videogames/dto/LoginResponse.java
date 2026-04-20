package com.tarea.videogames.dto;

import lombok.Data;
import lombok.AllArgsConstructor;

//contiene el token jwt y el nombre de usuario
@Data
@AllArgsConstructor
public class LoginResponse {
    private String token;
    private String username;
}