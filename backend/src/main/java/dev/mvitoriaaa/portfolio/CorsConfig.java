package dev.mvitoriaaa.portfolio;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
class CorsConfig implements WebMvcConfigurer {

    private final PortfolioProperties propriedades;

    CorsConfig(PortfolioProperties propriedades) {
        this.propriedades = propriedades;
    }

    /** O site só envia mensagens; a leitura não é liberada para navegadores. */
    @Override
    public void addCorsMappings(CorsRegistry registro) {
        registro.addMapping("/api/**").allowedOrigins(propriedades.origens()).allowedMethods("POST");
    }
}
