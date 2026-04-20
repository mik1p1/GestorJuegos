package com.tarea.videogames.repository;

import com.tarea.videogames.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    //este metodo se genera solo con el nombre
    //busca un usuario por su nombre de usuario
    Optional<User> findByUsername(String username);
}