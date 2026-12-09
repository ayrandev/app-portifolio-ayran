const CHAVE = "av.secao";

/**
 * Clique num link "/#secao" (menu, rodapé, botões). Na home, rola suave até a seção sem gravar
 * "#secao" no endereço: assim, quem volta ao site (ou o navegador sugere o endereço) abre no topo.
 * Em outra página, guarda a seção e deixa o link levar à home, que rola até ela ao montar.
 */
export function irParaSecao(evento, id) {
  if (window.location.pathname === "/") {
    evento.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  } else {
    sessionStorage.setItem(CHAVE, id);
  }
}

/**
 * Ao montar a home (useEffect): vai à seção pedida por um link de outra página; senão, começa no topo.
 * Devolve a limpeza do efeito: no modo estrito do React o efeito roda duas vezes, e só a última rola.
 */
export function posicionarHome() {
  window.history.scrollRestoration = "manual";
  // "#secao" antigo no endereço (favorito, sugestão do navegador) não arrasta mais a página
  if (window.location.hash) window.history.replaceState(null, "", window.location.pathname);
  const id = setTimeout(() => {
    const secao = sessionStorage.getItem(CHAVE);
    sessionStorage.removeItem(CHAVE);
    const alvo = secao && document.getElementById(secao);
    // "instant": o html tem scroll-behavior smooth, e a rolagem suave da carga se perdia
    if (alvo) alvo.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, 50);
  return () => clearTimeout(id);
}
