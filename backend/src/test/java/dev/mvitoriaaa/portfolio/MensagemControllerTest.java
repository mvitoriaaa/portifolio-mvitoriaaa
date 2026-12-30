package dev.mvitoriaaa.portfolio;

import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.options;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;

@SpringBootTest(properties = {"portfolio.chave-admin=chave-de-teste", "portfolio.limite-por-hora=2"})
@AutoConfigureMockMvc
class MensagemControllerTest {

    @Autowired
    MockMvc mvc;

    @Autowired
    MensagemRepository mensagens;

    @BeforeEach
    void limpar() {
        mensagens.deleteAll();
    }

    private ResultActions enviar(String email, String site) throws Exception {
        return mvc.perform(post("/api/mensagens").contentType(MediaType.APPLICATION_JSON).content("""
                {"nome": "Ana", "email": "%s", "texto": "Olá!", "site": "%s"}""".formatted(email, site)));
    }

    private ResultActions listar(String chave) throws Exception {
        return mvc.perform(get("/api/mensagens").header("X-Chave-Admin", chave));
    }

    @Test
    void guardaMensagemValida() throws Exception {
        enviar("ana@example.com", "").andExpect(status().isCreated());
        listar("chave-de-teste").andExpect(status().isOk()).andExpect(jsonPath("$[0].texto").value("Olá!"));
    }

    @Test
    void recusaEmailInvalido() throws Exception {
        enviar("ana", "").andExpect(status().isBadRequest());
    }

    @Test
    void ignoraRobo() throws Exception {
        enviar("ana@example.com", "http://spam.example").andExpect(status().isCreated());
        listar("chave-de-teste").andExpect(jsonPath("$", hasSize(0)));
    }

    @Test
    void limitaMensagensPorHora() throws Exception {
        enviar("ana@example.com", "").andExpect(status().isCreated());
        enviar("ana@example.com", "").andExpect(status().isCreated());
        enviar("ana@example.com", "").andExpect(status().isTooManyRequests());
    }

    @Test
    void protegeLeitura() throws Exception {
        listar("errada").andExpect(status().isUnauthorized());
        mvc.perform(get("/api/mensagens")).andExpect(status().isUnauthorized());
    }

    @Test
    void bloqueiaOutraOrigem() throws Exception {
        mvc.perform(options("/api/mensagens").header("Origin", "https://outro.example")
                .header("Access-Control-Request-Method", "POST")).andExpect(status().isForbidden());
    }
}
