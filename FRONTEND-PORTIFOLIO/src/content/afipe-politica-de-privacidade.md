# Política de Privacidade do Afipe

**Última atualização:** 9 de dezembro de 2026

Esta política explica como o aplicativo **Afipe – Assistente Financeiro Pessoal** ("Afipe") trata os seus dados.
O Afipe é desenvolvido por **AV Soluções Digitais**, CNPJ 67.763.463/0001-86, com sede em Fortaleza (CE) ("nós").
O texto segue a Lei Geral de Proteção de Dados (Lei 13.709/2018, "LGPD").

## 1. Resumo

- O Afipe **não tem cadastro, login nem servidor** com os seus dados.
- Tudo o que você digita fica **somente no seu celular**, num banco de dados **criptografado**.
- Nós **não vemos, não recebemos, não vendemos e não compartilhamos** os seus dados financeiros.
- O Afipe **não tem anúncios** e não acessa a sua conta bancária.

## 2. Quais dados o app guarda e onde

Você informa ao Afipe:

- seu nome ou apelido;
- sua renda;
- seu saldo;
- seus cartões: nome, bandeira, os 4 últimos números (se você quiser), limite e datas de fechamento e vencimento, nunca o número completo;
- suas contas fixas e parcelas;
- seus lançamentos de gastos e receitas;
- suas preferências do app.

Onde e como esses dados ficam guardados:

- **No seu aparelho, e em nenhum outro lugar.** Ficam num banco de dados criptografado com SQLCipher. A chave é criada no próprio celular e guardada no cofre do sistema (Android Keystore).
- **Sem backup do sistema.** O backup automático do Android está desligado para o Afipe, então esses dados não vão para a nuvem do Google.
- **PIN do Afipe, se você criar um.** Guardamos só um resumo criptográfico (hash) dele, também no cofre do sistema, e nunca o PIN em si.
- **Digital e rosto.** São conferidos pelo próprio Android. O Afipe só recebe a resposta "confirmado" ou "não confirmado".

## 3. Assinatura

A assinatura do Afipe é vendida e cobrada pelo **Google Play**.

- O pagamento, os dados do cartão e a sua conta Google ficam com o Google, conforme a [Política de Privacidade do Google](https://policies.google.com/privacy). Nós não recebemos esses dados.
- Para saber se a assinatura está ativa, o app consulta o Google Play no próprio celular. Essa consulta não leva nenhum dado financeiro seu.
- A data em que você começou a usar o app fica guardada no celular, para contar os dias de uso antes da assinatura.
- Cancelar ou mudar de plano é feito no Google Play, em Pagamentos e assinaturas.

## 4. Backup

O backup do Afipe é um arquivo `.afipe` **criptografado com uma senha que só você conhece** (AES-256-GCM).

- Você escolhe onde salvar: uma pasta do celular, ou o compartilhamento para um app ou serviço de sua escolha.
- Nós não recebemos esse arquivo e não temos como abri-lo.
- Se você esquecer a senha, o backup não pode ser recuperado.

## 5. Permissões do celular

| Permissão | Para quê | Quando |
| --- | --- | --- |
| Notificações | Lembretes de vencimento e o lembrete diário. O texto nunca mostra valores. | Só quando você liga o primeiro lembrete |
| Biometria | Abrir o app com digital ou rosto, se você ativar o bloqueio | Só se você ativar |
| Acesso a pasta escolhida | Salvar o backup automático na pasta que você indicar | Só se você ativar o backup automático |
| Compras no Google Play | Assinar e conferir a assinatura | Quando você abre a tela de assinatura |

## 6. Seus direitos

Como os dados ficam só no seu celular, você tem controle total sobre eles:

- **Ver e corrigir:** direto nas telas do app.
- **Levar para outro celular:** pelo backup.
- **Apagar:** em Mais › Apagar todos os dados. Isso apaga o banco e a chave de criptografia, e não tem volta. Desinstalar o app também apaga tudo.

Para qualquer pedido ou dúvida sobre privacidade, fale com o nosso encarregado (DPO): Ayran Vieira, ayran.developer@gmail.com.

## 7. Crianças

O Afipe é destinado a maiores de 18 anos e não é direcionado a crianças.

## 8. Mudanças nesta política

Se esta política mudar, a nova versão será publicada neste endereço com a data atualizada.
Mudanças importantes, como o início do envio de qualquer dado, também serão avisadas dentro do app antes de valer.

## 9. Contato

AV Soluções Digitais · ayran.developer@gmail.com · https://avsolucoesdigitais.vercel.app
