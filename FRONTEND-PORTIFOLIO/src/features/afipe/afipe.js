// Dados do Afipe usados na home e na página /afipe.
import icone from "../../assets/afipe/icone.png";
import inicio from "../../assets/afipe/inicio.jpg";
import previsao from "../../assets/afipe/previsao.jpg";
import lancar from "../../assets/afipe/lancar.jpg";
import recorrencias from "../../assets/afipe/recorrencias.jpg";

export const AFIPE_ICONE = icone;

/** prints do app (chave = texto em site.afipe.screens) */
export const AFIPE_TELAS = [
  { key: "inicio", src: inicio },
  { key: "previsao", src: previsao },
  { key: "lancar", src: lancar },
  { key: "recorrencias", src: recorrencias },
];

export const AFIPE_PRIVACIDADE = "/afipe/privacidade";
export const AFIPE_TERMOS = "/afipe/termos";
export const AFIPE_FEEDBACK = "/afipe/feedback";
