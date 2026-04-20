package com.tarea.videogames.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;


//sin esto el navegador bloquea las peticiones por seguridad
@Configuration
public class CorsConfig {

    @Bean
    public CorsFilter corsFilter() {
        CorsConfiguration config = new CorsConfiguration();

        //permitimos el origen de react
        config.addAllowedOrigin("http://localhost:5173");

        //permitimos todos los headers incluyendo Authorization
        config.addAllowedHeader("*");

        //permitimos todos los metodos http GET, POST, PUT, DELETE
        config.addAllowedMethod("*");

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);

        return new CorsFilter(source);
    }
}