package com.tarea.videogames.repository;

import com.tarea.videogames.model.Game;
import org.springframework.data.jpa.repository.JpaRepository;

//igual que UserRepository pero para videojuegos
//JpaRepository nos da findAll, save, deleteById, etc sin escribir sql
public interface GameRepository extends JpaRepository<Game, Long> {

}