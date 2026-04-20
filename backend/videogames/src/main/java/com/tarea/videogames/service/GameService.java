package com.tarea.videogames.service;

import com.tarea.videogames.dto.GameDTO;
import com.tarea.videogames.model.Game;
import com.tarea.videogames.repository.GameRepository;
import org.springframework.stereotype.Service;

import java.util.List;

//gestiona toda la logica del crud de videojuegos
@Service
public class GameService {

    private final GameRepository gameRepository;

    public GameService(GameRepository gameRepository) {
        this.gameRepository = gameRepository;
    }

    //devuelve todos los juegos de la base de datos
    public List<Game> findAll() {
        return gameRepository.findAll();
    }

    //busca un juego por su id
    //si no existe lanza un error
    public Game findById(Long id) {
        return gameRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("juego no encontrado"));
    }

    //crea un juego nuevo a partir de los datos del dto
    public Game create(GameDTO dto) {
        Game game = new Game();
        game.setTitle(dto.getTitle());
        game.setGenre(dto.getGenre());
        game.setPlatform(dto.getPlatform());
        game.setStatus(dto.getStatus());
        game.setRating(dto.getRating());
        return gameRepository.save(game);
    }

    //edita un juego existente con los datos nuevos del dto
    public Game update(Long id, GameDTO dto) {
        Game game = findById(id);
        game.setTitle(dto.getTitle());
        game.setGenre(dto.getGenre());
        game.setPlatform(dto.getPlatform());
        game.setStatus(dto.getStatus());
        game.setRating(dto.getRating());
        return gameRepository.save(game);
    }

    //elimina un juego por su id
    public void delete(Long id) {
        gameRepository.deleteById(id);
    }
}