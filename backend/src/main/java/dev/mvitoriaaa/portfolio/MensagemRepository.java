package dev.mvitoriaaa.portfolio;

import java.time.Instant;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

interface MensagemRepository extends JpaRepository<Mensagem, Long> {

    long countByRecebidaEmAfter(Instant instante);

    List<Mensagem> findTop100ByOrderByRecebidaEmDesc();
}
