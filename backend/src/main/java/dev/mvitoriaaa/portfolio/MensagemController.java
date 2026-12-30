package dev.mvitoriaaa.portfolio;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.Duration;
import java.time.Instant;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/mensagens")
class MensagemController {

    /** {@code site} é um campo escondido no formulário: só robôs preenchem. */
    record NovaMensagem(
            @NotBlank @Size(max = 100) String nome,
            @NotBlank @Email @Size(max = 254) String email,
            @NotBlank @Size(max = 2000) String texto,
            String site) {
    }

    private final MensagemRepository mensagens;
    private final PortfolioProperties propriedades;

    MensagemController(MensagemRepository mensagens, PortfolioProperties propriedades) {
        this.mensagens = mensagens;
        this.propriedades = propriedades;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    void enviar(@Valid @RequestBody NovaMensagem nova) {
        if (nova.site() != null && !nova.site().isBlank()) {
            return;
        }
        Instant agora = Instant.now();
        if (mensagens.countByRecebidaEmAfter(agora.minus(Duration.ofHours(1))) >= propriedades.limitePorHora()) {
            throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS);
        }
        mensagens.save(new Mensagem(nova.nome().strip(), nova.email().strip(), nova.texto().strip(), agora));
    }

    @GetMapping
    List<Mensagem> listar(@RequestHeader(name = "X-Chave-Admin", defaultValue = "") String chave) {
        String esperada = propriedades.chaveAdmin();
        if (esperada.isBlank() || !MessageDigest.isEqual(bytes(esperada), bytes(chave))) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        }
        return mensagens.findTop100ByOrderByRecebidaEmDesc();
    }

    private static byte[] bytes(String valor) {
        return valor.getBytes(StandardCharsets.UTF_8);
    }
}
