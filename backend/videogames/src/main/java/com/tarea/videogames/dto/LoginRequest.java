package com.tarea.videogames.dto;

import lombok.Data;

//datos que envia el usuario cuando intenta hacer login
@Data
public class LoginRequest {
    private String username;
    private String password;
}