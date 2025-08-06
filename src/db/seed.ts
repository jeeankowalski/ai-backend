/** biome-ignore-all lint/nursery/noAwaitInLoop: arquivo seed, não vai pra produção */
/** biome-ignore-all lint/suspicious/noConsole: arquivo seed, não vai pra produção */

// URL do endpoint local que receberá os tickets
const TARGET_URL = 'http://localhost:3333/content';

// Array com todos os 20 tickets (mesma estrutura de antes)
const tickets = [
  // --- NOTA FISCAL ELETRÔNICA ---
  {
    id: 1,
    content: `**Tema:** Nota Fiscal Eletrônica (NF-e)\n\n**Assunto:** Cancelamento de NF-e emitida\n**Dúvida do Cliente:** Efetuei a emissão de uma nota fiscal para um cliente, mas ele desistiu da compra. Como posso cancelar o documento?\n**Solução Proposta:** O cancelamento de uma NF-e pode ser feito diretamente no sistema, desde que esteja dentro do prazo legal de 24 horas e o destinatário não tenha se manifestado. Acesse o menu "NF-e > Gestão de Notas Fiscais", localize a nota desejada, clique em "Opções" e depois em "Cancelar NF-e". Será necessário informar o motivo do cancelamento.`,
  },
  {
    id: 2,
    content: `**Tema:** Nota Fiscal Eletrônica (NF-e)\n\n**Assunto:** Rejeição de NF-e: "Duplicidade"\n**Dúvida do Cliente:** Estou tentando transmitir uma NF-e e recebo a mensagem de erro "Rejeição: Duplicidade de NF-e". O que isso significa?\n**Solução Proposta:** Este erro geralmente ocorre quando uma nota com a mesma numeração e série já foi autorizada pela SEFAZ. Verifique na tela de "Gestão de Notas Fiscais" se a nota em questão já consta como "Autorizada". Caso positivo, basta seguir com o envio do DANFE e XML para o cliente.`,
  },
  {
    id: 3,
    content: `**Tema:** Nota Fiscal Eletrônica (NF-e)\n\n**Assunto:** Como emitir uma Carta de Correção Eletrônica (CC-e)\n**Dúvida do Cliente:** Preciso corrigir o código CFOP de uma nota que já foi autorizada. Como faço para emitir uma carta de correção?\n**Solução Proposta:** A Carta de Correção (CC-e) serve para corrigir erros simples. Acesse a nota fiscal na tela de gestão, vá em "Opções" e selecione "Gerar Carta de Correção". No campo que surgir, descreva a correção a ser feita. Lembre-se que valores e dados que alteram impostos não podem ser corrigidos via CC-e.`,
  },
  {
    id: 4,
    content: `**Tema:** Nota Fiscal Eletrônica (NF-e)\n\n**Assunto:** Envio automático do XML e DANFE por e-mail\n**Dúvida do Cliente:** Como faço para enviar o arquivo XML e o DANFE para o e-mail do meu cliente diretamente pelo sistema?\n**Solução Proposta:** Após a autorização da NF-e, na tela de gestão, selecione a nota e clique no botão "Enviar por E-mail". O sistema utilizará o e-mail cadastrado no cliente para o envio automático.`,
  },
  {
    id: 5,
    content: `**Tema:** Nota Fiscal Eletrônica (NF-e)\n\n**Assunto:** Erro ao validar NCM do produto\n**Dúvida do Cliente:** Minha nota está sendo rejeitada com um erro relacionado ao código NCM de um dos produtos. O que devo fazer?\n**Solução Proposta:** O erro indica que o código NCM (Nomenclatura Comum do Mercosul) informado no cadastro do produto está incorreto. Acesse o "Cadastro de Produtos", localize o item e insira o código válido e atualizado.`,
  },
  // --- CRM ---
  {
    id: 6,
    content:
      '**Tema:** CRM (Gestão de Relacionamento com o Cliente)\n\n**Assunto:** Lead não aparece no funil de vendas\n**Dúvida do Cliente:** Cadastrei um novo lead, mas não consigo encontrá-lo no meu funil de vendas. Onde ele pode estar?\n**Solução Proposta:** Verifique os filtros aplicados no seu funil (data, etapa, proprietário). Limpe todos os filtros para visualizar todos os leads. Se ainda não aparecer, verifique se o lead foi atribuído corretamente a você.',
  },
  {
    id: 7,
    content: `**Tema:** CRM (Gestão de Relacionamento com o Cliente)\n\n**Assunto:** Criar tarefa de acompanhamento para um cliente\n**Dúvida do Cliente:** Gostaria de agendar uma ligação de acompanhamento para um cliente. Como crio um lembrete no CRM?\n**Solução Proposta:** Dentro do cadastro do cliente, acesse a aba "Tarefas" ou "Atividades" e clique em "Nova Tarefa". Defina o tipo, descrição e a data, e o sistema irá notificá-lo no dia agendado.`,
  },
  {
    id: 8,
    content: `**Tema:** CRM (Gestão de Relacionamento com o Cliente)\n\n**Assunto:** Importar lista de contatos de uma planilha\n**Dúvida do Cliente:** Tenho uma lista de contatos em uma planilha e gostaria de importá-la para o CRM. É possível?\n**Solução Proposta:** Sim. Acesse o menu "CRM > Contatos" e procure pela opção "Importar". Baixe o modelo de planilha, preencha com seus dados e faça o upload do arquivo para o cadastro em massa.`,
  },
  {
    id: 9,
    content: `**Tema:** CRM (Gestão de Relacionamento com o Cliente)\n\n**Assunto:** Gerar relatório de oportunidades perdidas\n**Dúvida do Cliente:** Como posso visualizar todas as negociações que perdemos no último trimestre e os motivos?\n**Solução Proposta:** Vá até o módulo de "Relatórios" do CRM. Crie um novo "Relatório de Oportunidades". Nos filtros, defina o "Status" como "Perdida" e o "Período" para "Último Trimestre".`,
  },
  {
    id: 10,
    content: `**Tema:** CRM (Gestão de Relacionamento com o Cliente)\n\n**Assunto:** Alterar o proprietário de uma negociação\n**Dúvida do Cliente:** Um vendedor saiu e preciso passar as negociações dele para outra pessoa. Como faço isso?\n**Solução Proposta:** Na lista de oportunidades, filtre pelas que pertencem ao vendedor antigo, selecione todas e procure pela opção "Alterar Proprietário". Em seguida, selecione o novo vendedor responsável.`,
  },
  // --- CADASTRO DE PEDIDOS ---
  {
    id: 11,
    content: `**Tema:** Cadastro de Pedidos\n\n**Assunto:** Pedido bloqueado por falta de estoque\n**Dúvida do Cliente:** Estou tentando faturar um pedido, mas o sistema exibe uma mensagem de "Produto sem estoque suficiente".\n**Solução Proposta:** Essa mensagem indica que o sistema não encontrou saldo físico para um ou mais itens. Verifique o estoque do produto. Pode ser necessário realizar uma entrada de nota de compra ou um ajuste de inventário.`,
  },
  {
    id: 12,
    content: `**Tema:** Cadastro de Pedidos\n\n**Assunto:** Aplicar desconto em um item específico do pedido\n**Dúvida do Cliente:** Quero dar um desconto em apenas um dos itens do pedido, não no total. Onde faço isso?\n**Solução Proposta:** Ao lançar os itens no pedido, cada linha de produto possui um campo para "Desconto (%)" ou "Desconto (R$)". Preencha o desconto desejado apenas na linha do produto específico.`,
  },
  {
    id: 13,
    content: `**Tema:** Cadastro de Pedidos\n\n**Assunto:** Duplicar um pedido antigo para agilizar a venda\n**Dúvida do Cliente:** Meu cliente faz sempre a mesma compra. Existe uma forma de não precisar digitar tudo de novo?\n**Solução Proposta:** Sim. Acesse o histórico de pedidos do cliente, localize o último pedido, clique em "Opções" e selecione "Duplicar Pedido". O sistema criará um novo pedido com todos os itens do anterior.`,
  },
  {
    id: 14,
    content: `**Tema:** Cadastro de Pedidos\n\n**Assunto:** Cálculo automático do frete não funciona\n**Dúvida do Cliente:** O valor do frete não está sendo calculado quando fecho o pedido. O que há de errado?\n**Solução Proposta:** Verifique se o cadastro do cliente possui o CEP e endereço completos. Além disso, certifique-se de que uma "Transportadora" e "Modalidade de Frete" foram selecionadas no pedido.`,
  },
  {
    id: 15,
    content:
      '**Tema:** Cadastro de Pedidos\n\n**Assunto:** Alterar endereço de entrega de pedido já confirmado\n**Dúvida do Cliente:** Confirmei o pedido, mas preciso alterar o endereço de entrega e o campo está bloqueado.\n**Solução Proposta:** Por segurança, após a confirmação, o sistema pode bloquear a edição. A solução mais segura é cancelar o pedido atual e gerar um novo, duplicando o anterior e inserindo o endereço correto.',
  },
  // --- FINANCEIRO ---
  {
    id: 16,
    content: `**Tema:** Financeiro\n\n**Assunto:** Como gerar um arquivo de remessa para o banco\n**Dúvida do Cliente:** Preciso enviar os boletos que emiti para o banco registrar. Como gero o arquivo de remessa?\n**Solução Proposta:** Acesse "Financeiro > Contas a Receber > Boletos". Filtre os boletos com status "Aguardando Remessa", selecione-os e clique em "Gerar Arquivo de Remessa". O sistema criará o arquivo para ser enviado ao banco.`,
  },
  {
    id: 17,
    content: `**Tema:** Financeiro\n\n**Assunto:** Baixa de pagamento feita em duplicidade\n**Dúvida do Cliente:** Dei baixa no pagamento de uma mesma fatura duas vezes. Como estorno um dos lançamentos?\n**Solução Proposta:** Localize o título liquidado, acesse os detalhes e visualize os "Lançamentos de Baixa". Identifique o pagamento duplicado e use a opção "Estornar Baixa" ou "Cancelar Lançamento".`,
  },
  {
    id: 18,
    content: `**Tema:** Financeiro\n\n**Assunto:** Onde encontro o relatório de fluxo de caixa?\n**Dúvida do Cliente:** Não consigo achar o relatório de fluxo de caixa para ver as entradas e saídas.\n**Solução Proposta:** O relatório geralmente fica no menu "Financeiro > Relatórios > Fluxo de Caixa". Ao abri-lo, você poderá definir o período e selecionar as contas bancárias que deseja incluir na análise.`,
  },
  {
    id: 19,
    content: `**Tema:** Financeiro\n\n**Assunto:** Registrar pagamento parcial de uma fatura\n**Dúvida do Cliente:** Meu cliente pagou apenas uma parte de uma fatura. Como registro isso?\n**Solução Proposta:** Abra a fatura em "Contas a Receber". Em vez de "Liquidar Título", procure por "Realizar Baixa Parcial". Informe o valor que o cliente pagou e o sistema manterá o saldo restante em aberto.`,
  },
  {
    id: 20,
    content: `**Tema:** Financeiro\n\n**Assunto:** Juros e multa não calculados em título vencido\n**Dúvida do Cliente:** O sistema não calcula os juros e a multa de um título vencido. Por quê?\n**Solução Proposta:** Verifique se as taxas de juros e multa estão configuradas em "Financeiro > Configurações". Defina as porcentagens corretas. Após configurar, ao acessar um título vencido, o sistema calculará os acréscimos automaticamente.`,
  },
  {
    id: 21,
    content: `**Tema:** Nota Fiscal Eletrônica (NF-e)\n\n**Assunto:** Inutilização de faixa de numeração de NF-e\n**Dúvida do Cliente:** Houve um pulo na sequência das minhas notas fiscais. A nota 150 foi emitida e a seguinte deveria ser a 151, mas o sistema saltou para 152. Como regularizo o número 151?\n**Solução Proposta:** A numeração que não foi utilizada precisa ser comunicada à SEFAZ através de um evento de "Inutilização". No sistema, acesse "NF-e > Manutenção > Inutilizar Numeração". Informe o número inicial e final da faixa que será inutilizada (no seu caso, de 151 a 151) e o motivo.`,
  },
  {
    id: 22,
    content: `**Tema:** Nota Fiscal Eletrônica (NF-e)\n\n**Assunto:** Emissão de NF-e de Devolução de Mercadoria\n**Dúvida do Cliente:** Um cliente devolveu um produto que vendemos. Como emito a nota fiscal de devolução referenciando a venda original?\n**Solução Proposta:** Para emitir uma NF-e de Devolução, vá em "NF-e > Emitir Nota Fiscal" e utilize uma finalidade de "Devolução de Mercadoria". O sistema habilitará uma seção para "NF-e Referenciada". Nela, você deve inserir a chave de acesso da nota fiscal de venda original.`,
  },
  {
    id: 23,
    content: `**Tema:** Nota Fiscal Eletrônica (NF-e)\n\n**Assunto:** Rejeição: "CSOSN incompatível com a operação"\n**Dúvida do Cliente:** Minha empresa é do Simples Nacional e estou recebendo um erro sobre o código CSOSN. O que é isso?\n**Solução Proposta:** O CSOSN é o código que define a tributação de ICMS para empresas do Simples Nacional. Verifique no "Cadastro do Produto > Aba Tributação" se o CSOSN está correto para uma operação de venda (ex: 102). Consulte seu contador para confirmar o código.`,
  },
  {
    id: 24,
    content: `**Tema:** Nota Fiscal Eletrônica (NF-e)\n\n**Assunto:** Como emitir uma NF-e de Remessa para Conserto\n**Dúvida do Cliente:** Preciso enviar um equipamento para um fornecedor para conserto. Qual tipo de nota devo emitir?\n**Solução Proposta:** Você deve emitir uma NF-e de "Remessa para Conserto", utilizando o CFOP adequado (ex: 5.915). A nota não terá destaque de impostos. Descreva o produto e o motivo nos dados adicionais.`,
  },
  {
    id: 25,
    content: `**Tema:** Nota Fiscal Eletrônica (NF-e)\n\n**Assunto:** Erro de "Timeout" ao comunicar com a SEFAZ\n**Dúvida do Cliente:** Estou tentando autorizar uma nota, mas o sistema informa um erro de "timeout".\n**Solução Proposta:** Esse erro indica uma instabilidade na comunicação com os servidores da SEFAZ. Aguarde alguns minutos e tente novamente. Verifique o status do serviço da SEFAZ para confirmar se eles não estão fora do ar.`,
  },
  {
    id: 26,
    content: `**Tema:** CRM\n\n**Assunto:** Como segmentar clientes por tags\n**Dúvida do Cliente:** Gostaria de criar uma lista de "Clientes VIP". Como posso marcar esses clientes no CRM?\n**Solução Proposta:** Utilize o sistema de tags. Abra o cadastro de cada cliente, procure pelo campo "Tags" e adicione a tag "VIP". Depois, na lista de clientes, você poderá filtrar por todos que possuem essa tag.`,
  },
  {
    id: 27,
    content: `**Tema:** CRM\n\n**Assunto:** Personalizar as etapas do funil de vendas\n**Dúvida do Cliente:** Meu processo de vendas tem uma etapa de "Visita Técnica" que não existe no funil padrão. É possível adicionar?\n**Solução Proposta:** Sim. Acesse "CRM > Configurações > Funil de Vendas". Clique em "Adicionar Etapa", dê o nome de "Visita Técnica" e posicione-a na ordem correta do seu processo.`,
  },
  {
    id: 28,
    content: `**Tema:** CRM\n\n**Assunto:** E-mails trocados não aparecem no histórico do cliente\n**Dúvida do Cliente:** Integrei meu e-mail com o CRM, mas as mensagens não estão sendo registradas na timeline do contato.\n**Solução Proposta:** Verifique em "CRM > Configurações > Integrações de E-mail" se sua conta ainda está conectada e autorizada. Pode ser necessário refazer a autenticação.`,
  },
  {
    id: 29,
    content: `**Tema:** CRM\n\n**Assunto:** Como medir a taxa de conversão da equipe\n**Dúvida do Cliente:** Preciso de um relatório que mostre quantas oportunidades foram abertas e quantas foram ganhas por cada vendedor.\n**Solução Proposta:** Vá ao módulo de "Relatórios" do CRM. Crie um novo relatório de "Desempenho de Vendas". Agrupe os dados por "Proprietário" (vendedor) e utilize os campos para contar o total de oportunidades e o total com status "Ganha".`,
  },
  {
    id: 30,
    content: `**Tema:** CRM\n\n**Assunto:** Unificar contatos duplicados\n**Dúvida do Cliente:** Tenho o mesmo cliente cadastrado duas vezes. Como posso juntar os dois cadastros em um só?\n**Solução Proposta:** Selecione os dois cadastros duplicados na lista de contatos e use a ferramenta "Mesclar". O sistema mostrará os dados lado a lado, permitindo que você escolha qual informação manter no cadastro final.`,
  },
  {
    id: 31,
    content: `**Tema:** Cadastro de Pedidos\n\n**Assunto:** Pedido bloqueado por limite de crédito do cliente\n**Dúvida do Cliente:** Ao aprovar um pedido, o sistema informa que ele está "Bloqueado por Limite de Crédito Excedido".\n**Solução Proposta:** Acesse o "Cadastro do Cliente > Aba Financeiro" para consultar seu limite de crédito. O pedido excede esse limite e precisa de liberação de um supervisor ou da quitação de débitos antigos pelo cliente.`,
  },
  {
    id: 32,
    content: `**Tema:** Cadastro de Pedidos\n\n**Assunto:** Usar uma tabela de preços específica para um cliente\n**Dúvida do Cliente:** Quando crio um pedido para um revendedor, o sistema puxa o preço padrão, e não o de revenda.\n**Solução Proposta:** No cabeçalho do pedido, certifique-se de selecionar a "Tabela de Preços" correta ("Revendedores") antes de adicionar os produtos. Você também pode vincular a tabela diretamente no cadastro do cliente.`,
  },
  {
    id: 33,
    content: `**Tema:** Cadastro de Pedidos\n\n**Assunto:** Verificar o status de separação e envio do pedido\n**Dúvida do Cliente:** Como sei se um pedido já foi separado no estoque ou se já foi entregue à transportadora?\n**Solução Proposta:** Pesquise pelo pedido em "Vendas > Consulta de Pedidos". A coluna "Status" indicará a fase atual ("Em Separação", "Faturado", "Enviado"). Detalhes como o código de rastreio também podem estar disponíveis.`,
  },
  {
    id: 34,
    content: `**Tema:** Cadastro de Pedidos\n\n**Assunto:** Lançar um produto com grade de tamanho e cor\n**Dúvida do Cliente:** Vendo camisetas e preciso especificar no pedido 5 M azul e 3 G preta. Como faço?\n**Solução Proposta:** Seu produto deve estar cadastrado com "Grade". Ao adicionar o item ao pedido, o sistema abrirá uma janela para você especificar a quantidade para cada variação de tamanho e cor.`,
  },
  {
    id: 35,
    content: `**Tema:** Cadastro de Pedidos\n\n**Assunto:** Adicionar um serviço ao pedido de venda\n**Dúvida do Cliente:** Preciso cobrar pelo serviço de instalação no mesmo pedido dos produtos. Como incluo esse valor?\n**Solução Proposta:** Crie um item do tipo "Serviço" no seu "Cadastro de Produtos/Serviços". Depois, adicione esse item ao pedido de venda, da mesma forma que adiciona um produto, e defina o valor.`,
  },
  {
    id: 36,
    content: `**Tema:** Financeiro\n\n**Assunto:** Como realizar a conciliação bancária\n**Dúvida do Cliente:** Baixei o extrato .ofx do banco. Como importo no sistema para comparar com meus lançamentos?\n**Solução Proposta:** Acesse "Financeiro > Conciliação Bancária". Clique em "Importar Extrato" e faça o upload do seu arquivo. O sistema exibirá as movimentações lado a lado com seus lançamentos para você confirmar as associações.`,
  },
  {
    id: 37,
    content: `**Tema:** Financeiro\n\n**Assunto:** Processar arquivo de retorno do banco\n**Dúvida do Cliente:** Como dou baixa automática nos boletos usando o arquivo de retorno do banco?\n**Solução Proposta:** Vá em "Financeiro > Contas a Receber > Retorno Bancário". Clique em "Processar Arquivo de Retorno", selecione o arquivo do banco e o sistema lerá e liquidará os boletos pagos automaticamente.`,
  },
  {
    id: 38,
    content: `**Tema:** Financeiro\n\n**Assunto:** Lançar uma despesa para um centro de custo\n**Dúvida do Cliente:** Como aloco a conta de energia ao departamento de "Produção"?\n**Solução Proposta:** Na tela de "Contas a Pagar", ao criar o lançamento, procure pelo campo "Centro de Custo" e selecione "Produção". Se precisar dividir, use a opção de "Rateio".`,
  },
  {
    id: 39,
    content: `**Tema:** Financeiro\n\n**Assunto:** Gerar um relatório de contas a pagar por período\n**Dúvida do Cliente:** Preciso saber o total de contas a pagar na próxima semana. Qual relatório uso?\n**Solução Proposta:** Acesse "Financeiro > Relatórios > Contas a Pagar". Filtre pelo "Período de Vencimento", selecionando as datas da próxima semana, para listar todas as despesas e o valor total.`,
  },
  {
    id: 40,
    content: `**Tema:** Financeiro\n\n**Assunto:** Renegociar uma dívida e gerar novas parcelas\n**Dúvida do Cliente:** Como cancelo boletos vencidos de um cliente e gero novos com novas datas?\n**Solução Proposta:** Em "Contas a Receber", selecione os títulos vencidos do cliente e use a função "Renegociação de Dívida". O sistema cancelará os títulos antigos e gerará um novo acordo de parcelamento com novos boletos.`,
  },
];

// Função assíncrona para enviar os tickets um por um usando Fetch
const sendAllTickets = async () => {
  console.log(
    `Iniciando o envio de ${tickets.length} tickets para ${TARGET_URL} usando Fetch...`
  );

  for (const ticket of tickets) {
    try {
      const requestBody = {
        content: ticket.content,
      };

      // Configura e envia a requisição POST com Fetch
      const response = await fetch(TARGET_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody), // O corpo da requisição precisa ser uma string JSON
      });

      // Verifica se a resposta da requisição foi bem-sucedida (status 2xx)
      if (response.ok) {
        console.log(
          `Ticket #${ticket.id} enviado com sucesso! Status: ${response.status}`
        );
      } else {
        // Se o servidor respondeu com um erro (status 4xx ou 5xx)
        console.error(
          `Falha ao enviar o Ticket #${ticket.id}. Status: ${response.status} ${response.statusText}`
        );
        const errorBody = await response.text(); // Lê o corpo do erro como texto
        console.error('Detalhes do erro do servidor:', errorBody);
      }
    } catch (error) {
      // Captura erros de rede (ex: servidor offline)
      console.error(
        `Erro de rede ao enviar o Ticket #${ticket.id}: ${String(error)}`
      );
      // Em Node.js, erros de conexão como 'ECONNREFUSED' estão na propriedade 'cause'
      // if (error.cause && error.cause.code === 'ECONNREFUSED') {
      //   console.error(
      //     'Erro de conexão: Verifique se o seu servidor local está rodando em http://localhost:3333'
      //   );
      //   break; // Interrompe o loop se não for possível conectar
      // }
    }
  }

  console.log('Processo de envio finalizado.');
};

// Executa a função
sendAllTickets();
