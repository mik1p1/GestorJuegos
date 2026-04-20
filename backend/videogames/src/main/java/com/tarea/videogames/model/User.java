package com.tarea.videogames.model;

import jakarta.persistence.*;
import lombok.Data;

//esta clase representa la tabla de usuarios en la base de datos
@Data
@Entity
@Table(name = "users")
public class User {

    //id autoincremental, clave primaria
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    //nombre de usuario, no puede repetirse
    @Column(unique = true, nullable = false)
    private String username;

    //contraseña encriptada, nunca en texto plano
    @Column(nullable = false)
    private String password;
}