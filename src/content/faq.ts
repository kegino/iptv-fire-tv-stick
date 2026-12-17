export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    q: "Como instalar IPTV no Fire TV Stick usando o Downloader?",
    a: "Basta abrir a Amazon Appstore no seu Fire TV Stick, baixar o aplicativo gratuito Downloader, ativar a permissão 'Instalar aplicativos desconhecidos' para ele nas Opções de Desenvolvedor e digitar o código numérico curto que enviamos no WhatsApp. Em menos de 2 minutos o player instala e você entra com seu login.",
  },
  {
    q: "Como liberar as Opções de Desenvolvedor no Fire OS?",
    a: "No menu do Fire TV Stick, vá em Configurações > Meu Fire TV > Sobre. Selecione o nome do seu aparelho (ex.: Fire TV Stick 4K Max) e aperte o botão central do controle 7 vezes seguidas até aparecer a mensagem 'Você já é um desenvolvedor'. Depois volte uma tela, abra Opções de Desenvolvedor e ative a permissão para o Downloader.",
  },
  {
    q: "O IPTV roda bem no Fire TV Stick Lite sem travar?",
    a: "Sim. Nossas transmissões utilizam codec H265 de alta eficiência e indicamos players ultraleves com decodificação por hardware (HW), perfeitos para o 1 GB de RAM do Fire TV Stick Lite. Mantendo o cache limpo e usando Wi-Fi 5 GHz, a troca de canais fica instantânea.",
  },
  {
    q: "Quais ajustes fazer no Fire TV Stick 4K e 4K Max para assistir em 4K HDR?",
    a: "Em Configurações > Tela e Sons > Tela, deixe a Resolução de Vídeo em 'Automático (até 4K Ultra HD)', Profundidade de Cor em 10 bits e Alcance Dinâmico em 'Adaptável'. No player de IPTV, selecione decodificação por hardware e nossa pasta de canais 4K HDR com conexão a partir de 30 Mbps.",
  },
  {
    q: "Como liberar espaço e limpar cache se o Fire Stick ficar lento?",
    a: "Acesse Configurações > Aplicativos > Gerenciar aplicativos instalados, escolha aplicativos pouco usados para desinstalar e clique em 'Limpar cache' nos apps maiores (nunca em Limpar dados do player, para não apagar seu login). Manter ao menos 1,5 GB livres garante navegação fluida no Fire OS.",
  },
  {
    q: "Posso fazer um teste grátis no meu Fire TV Stick antes de assinar?",
    a: "Com certeza. Enviamos o passo a passo ilustrado por print no WhatsApp, o código do Downloader e um acesso de teste completo com 35.000+ canais, filmes, séries e esportes para você validar estabilidade e imagem direto na sua TV antes de pagar.",
  },
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  {
    q: "O controle com Alexa continua funcionando normalmente dentro do app de IPTV?",
    a: "Sim. Todo o controle direcional, botão voltar, menu de opções e controle de volume da TV funcionam de forma nativa nos players recomendados para Fire OS, deixando a navegação parecida com a de TV por assinatura.",
  },
  {
    q: "Qual a velocidade de internet ideal para IPTV no Fire TV Stick?",
    a: "Para canais em HD e Full HD, 15 Mbps estáveis já atendem perfeitamente. Para canais 4K HDR e eventos esportivos em 60 fps, recomendamos 30 Mbps ou mais, de preferência no Wi-Fi 5 GHz (ou Wi-Fi 6/6E no Fire TV Stick 4K Max) ou adaptador Ethernet USB.",
  },
  {
    q: "Além do Fire TV Stick, minha lista funciona em outros aparelhos?",
    a: "Sim. Você recebe acesso compatível com listas M3U e protocolos HLS, MPEGTS, RTMP e MAG, podendo usar também em Smart TVs, celulares Android, iPhone, computadores e TV Box (1 tela simultânea por plano, com opção de pontos adicionais).",
  },
  {
    q: "Quais são os preços e formas de pagamento para assinar?",
    a: "Temos plano Mensal por R$35, Trimestral por R$100, Semestral por R$170 e Anual por R$300 — todos com o mesmo catálogo de 35.000+ canais e VOD. O pagamento é feito via Pix ou cartão pelo checkout seguro, com ativação imediata.",
  },
  {
    q: "Como funciona a renovação sem perder meus favoritos no Fire Stick?",
    a: "Antes do vencimento, basta chamar nossa equipe no WhatsApp. Renovamos diretamente no mesmo usuário e senha, preservando seus canais favoritos, categorias bloqueadas e histórico de séries sem precisar reinstalar nada.",
  },
];
