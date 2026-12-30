package dev.mvitoriaaa.portfolio;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import java.time.Instant;

@Entity
public class Mensagem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String nome;

    @Column(nullable = false, length = 254)
    private String email;

    @Column(nullable = false, length = 2000)
    private String texto;

    @Column(nullable = false)
    private Instant recebidaEm;

    protected Mensagem() {
    }

    public Mensagem(String nome, String email, String texto, Instant recebidaEm) {
        this.nome = nome;
        this.email = email;
        this.texto = texto;
        this.recebidaEm = recebidaEm;
    }

    public Long getId() {
        return id;
    }

    public String getNome() {
        return nome;
    }

    public String getEmail() {
        return email;
    }

    public String getTexto() {
        return texto;
    }

    public Instant getRecebidaEm() {
        return recebidaEm;
    }
}
