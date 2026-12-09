// Dados institucionais exibidos no site. Campos vazios não aparecem na tela.
export const company = {
  name: "AV Soluções Digitais",
  legalName: "",
  cnpj: "67.763.463/0001-86",
  whatsapp: "5585985398517",
  whatsappDisplay: "(85) 98539-8517",
  city: "Fortaleza · CE",
  address: "",
  email: "ayran.developer@gmail.com",
  instagram: "https://www.instagram.com/avsolucoesdigitais_",
  linkedin: "",
  github: "",
};

export const whatsappLink = (message = "") =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;
