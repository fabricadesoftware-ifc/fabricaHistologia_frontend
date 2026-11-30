/**
 * Só os construtores de mensagem que o @openreplay/tracker-vuex usa (códigos do tracker 18.2.0).
 *
 * O vite.config aponta '@openreplay/tracker' para este arquivo: sem isso o bundle levaria o
 * tracker inteiro (~180 KB) só por causa de 3 funções, e o tracker já vem do s.js do snippet.
 */
export const Messages = {
  OTable: (key, value) => [41, key, value],
  StateAction: (type) => [42, type],
  Vuex: (mutation, state) => [45, mutation, state],
}
