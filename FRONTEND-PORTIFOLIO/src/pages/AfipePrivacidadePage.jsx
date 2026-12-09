import { Fragment, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../features/site/Navbar";
import Footer from "../features/site/Footer";
import TechBackground from "../components/ui/TechBackground";
// mesmo texto de afipe/loja/politica-de-privacidade.md (copie de lá quando a política mudar)
import politica from "../content/afipe-politica-de-privacidade.md?raw";

/** **negrito**, `código` e [link](url) dentro de uma linha */
function Inline({ texto }) {
  const partes = texto.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return partes.map((p, i) => {
    if (p.startsWith("**")) return <strong key={i} className="text-ink">{p.slice(2, -2)}</strong>;
    if (p.startsWith("`")) return <code key={i} className="px-1 rounded bg-surface text-ink">{p.slice(1, -1)}</code>;
    const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link)
      return (
        <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer" className="text-accent underline">
          {link[1]}
        </a>
      );
    return <Fragment key={i}>{p}</Fragment>;
  });
}

/** Markdown simples da política: títulos, parágrafos, listas e uma tabela. */
function Markdown({ texto }) {
  const blocos = [];
  const linhas = texto.split(/\r?\n/);
  for (let i = 0; i < linhas.length; i++) {
    const l = linhas[i];
    if (!l.trim()) continue;
    if (l.startsWith("# ")) blocos.push({ tipo: "h1", texto: l.slice(2) });
    else if (l.startsWith("## ")) blocos.push({ tipo: "h2", texto: l.slice(3) });
    else if (l.startsWith("- ")) {
      const itens = [];
      while (i < linhas.length && linhas[i].startsWith("- ")) itens.push(linhas[i++].slice(2));
      i--;
      blocos.push({ tipo: "ul", itens });
    } else if (l.startsWith("|")) {
      const linhasTabela = [];
      while (i < linhas.length && linhas[i].startsWith("|")) linhasTabela.push(linhas[i++]);
      i--;
      const celulas = (s) => s.split("|").slice(1, -1).map((c) => c.trim());
      blocos.push({ tipo: "tabela", cabecalho: celulas(linhasTabela[0]), linhas: linhasTabela.slice(2).map(celulas) });
    } else blocos.push({ tipo: "p", texto: l });
  }

  return blocos.map((b, k) => {
    if (b.tipo === "h1")
      return (
        <h1 key={k} className="font-display text-3xl sm:text-4xl font-semibold text-ink">
          {b.texto}
        </h1>
      );
    if (b.tipo === "h2")
      return (
        <h2 key={k} className="font-display text-xl font-semibold text-ink pt-6">
          {b.texto}
        </h2>
      );
    if (b.tipo === "ul")
      return (
        <ul key={k} className="list-disc pl-6 space-y-2">
          {b.itens.map((t, j) => (
            <li key={j}>
              <Inline texto={t} />
            </li>
          ))}
        </ul>
      );
    if (b.tipo === "tabela")
      return (
        <div key={k} className="overflow-x-auto">
          <table className="w-full text-sm border border-line">
            <thead className="bg-surface">
              <tr>
                {b.cabecalho.map((c) => (
                  <th key={c} className="text-left p-3 font-semibold text-ink border-b border-line">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.linhas.map((linha, j) => (
                <tr key={j} className="border-b border-line">
                  {linha.map((c, x) => (
                    <td key={x} className="p-3 align-top">
                      <Inline texto={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    return (
      <p key={k}>
        <Inline texto={b.texto} />
      </p>
    );
  });
}

/** Política de privacidade do app Afipe (link usado na Google Play). */
export default function AfipePrivacidadePage() {
  useEffect(() => {
    document.title = "Política de Privacidade · Afipe";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen bg-canvas overflow-clip">
      <TechBackground />
      <div className="relative z-10">
        <Navbar />
        <main className="max-w-3xl mx-auto px-6 pt-28 pb-10 space-y-4 text-subtle leading-relaxed">
          <Link to="/afipe" className="inline-flex text-sm text-accent hover:underline">
            ← Afipe
          </Link>
          <Markdown texto={politica} />
        </main>
        <Footer />
      </div>
    </div>
  );
}
