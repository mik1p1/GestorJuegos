package com.tarea.videogames.dto;

import lombok.Data;

//datos que viajan entre frontend y backend
@Data
public class GameDTO {
    private Long id;
    private String title;
    private String genre;
    private String platform;
    private String status;
    private Integer rating;
}
