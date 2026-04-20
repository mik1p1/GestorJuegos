package com.tarea.videogames.model;

import jakarta.persistence.*;
import lombok.Data;

//esta clase representa la tabla de videojuegos en la base de datos
@Data
@Entity
@Table(name = "games")
public class Game {

    //id autoincremental, clave primaria
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    //titulo del juego
    @Column(nullable = false)
    private String title;

    //genero del juego, por ejemplo RPG, accion, deportes
    private String genre;

    //plataforma, por ejemplo PC, PS5, Switch
    private String platform;

    //estado: PENDING, PLAYING o COMPLETED
    private String status;

    //puntuacion del 1 al 10
    private Integer rating;
}