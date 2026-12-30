import { isDevMode } from '@angular/core';

/**
 * Endereço da API Spring Boot (pasta backend/).
 * Enquanto estiver vazio em produção, o formulário de contato não aparece no site.
 */
const API_EM_PRODUCAO = '';

export const apiUrl = isDevMode() ? 'http://localhost:8080' : API_EM_PRODUCAO;
