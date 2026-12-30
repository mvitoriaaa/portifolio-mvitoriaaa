package dev.mvitoriaaa.portfolio;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties("portfolio")
public record PortfolioProperties(String[] origens, String chaveAdmin, int limitePorHora) {
}
