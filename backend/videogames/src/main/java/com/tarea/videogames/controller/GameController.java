package com.tarea.videogames.controller;

import com.tarea.videogames.dto.GameDTO;
import com.tarea.videogames.model.Game;
import com.tarea.videogames.service.GameService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/games")
public class GameController {

    private final GameService gameService;

    public GameController(GameService gameService) {
        this.gameService = gameService;
    }

    //devuelve la lista completa de juegos en formato json
    @GetMapping
    public ResponseEntity<List<Game>> getAll() {
        return ResponseEntity.ok(gameService.findAll());
    }

    //devuelve un juego concreto buscado por su id
    //{id} en la url se captura con @PathVariable
    @GetMapping("/{id}")
    public ResponseEntity<Game> getById(@PathVariable Long id) {
        return ResponseEntity.ok(gameService.findById(id));
    }

    //crea un juego nuevo con los datos que envia react en el body
    //@RequestBody convierte el json del body en un objeto GameDTO
    @PostMapping
    public ResponseEntity<Game> create(@RequestBody GameDTO dto) {
        return ResponseEntity.ok(gameService.create(dto));
    }

    //edita un juego existente, recibe el id en la url y los datos nuevos en el body
    @PutMapping("/{id}")
    public ResponseEntity<Game> update(@PathVariable Long id,
                                       @RequestBody GameDTO dto) {
        return ResponseEntity.ok(gameService.update(id, dto));
    }

    //elimina un juego por su id
    //devuelve 204 no content porque no hay nada que devolver tras borrar
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        gameService.delete(id);
        return ResponseEntity.noContent().build();
    }
}