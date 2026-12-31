/* Dados de jogo resumidos. Confira no Livro de Regras / Sobrevivendo ao Horror. */
const CATALOGO = {
  habilidades: [
    ["Ataque Especial", "[Classe] Combatente. Gaste PE para bônus no ataque ou no dano (2 PE: +5; cresce com o NEX)."],
    ["Eclético", "[Classe] Especialista. Gaste 2 PE para usar uma perícia como se fosse treinado."],
    ["Perito", "[Classe] Especialista. Gaste PE para somar um dado em perícias escolhidas (2 PE: +1d6; cresce com o NEX)."],
    ["Escolhido pelo Outro Lado", "[Classe] Ocultista. Aprende e conjura rituais; novos círculos conforme o NEX."],
    ["Armamento Pesado", "[Combatente] Proficiência com armas pesadas."],
    ["Artista Marcial", "[Combatente] Ataques desarmados causam mais dano."],
    ["Ataque de Oportunidade", "[Combatente] Reação e PE para atacar quem sai de perto de você."],
    ["Combater com Duas Armas", "[Combatente] Ataca com as duas armas, com penalidade nos testes."],
    ["Combate Defensivo", "[Combatente] Penalidade no ataque em troca de Defesa."],
    ["Golpe Demolidor", "[Combatente] Mais dano ao quebrar objetos."],
    ["Golpe Pesado", "[Combatente] Mais dano com armas corpo a corpo."],
    ["Incansável", "[Combatente] PE para repetir ou melhorar esforço físico e resistência."],
    ["Presteza Atlética", "[Combatente] PE para bônus em testes de movimento."],
    ["Proteção Pesada", "[Combatente] Proficiência com proteções pesadas."],
    ["Reflexos Defensivos", "[Combatente] +2 em Defesa e testes de resistência."],
    ["Saque Rápido", "[Combatente] Saca ou guarda itens como ação livre."],
    ["Segurar o Gatilho", "[Combatente] PE para ataques extras com arma de fogo após acertar."],
    ["Sentido Tático", "[Combatente] Analisa o ambiente para ganhar Defesa e resistência."],
    ["Tanque de Guerra", "[Combatente] Proteção pesada concede mais Defesa e redução de dano."],
    ["Tiro Certeiro", "[Combatente] Melhora o dano de disparos, mesmo em combate próximo."],
    ["Tiro de Cobertura", "[Combatente] Dispara para atrapalhar um alvo."],
    ["Artista Marcial", "[Especialista] Ataques desarmados causam mais dano."],
    ["Balística Avançada", "[Especialista] Proficiência com armas táticas de fogo e mais dano."],
    ["Conhecimento Aplicado", "[Especialista] PE para usar Intelecto em outra perícia."],
    ["Hacker", "[Especialista] Facilita invadir sistemas."],
    ["Mãos Rápidas", "[Especialista] PE para agir rápido em testes de Crime."],
    ["Mochila de Utilidades", "[Especialista] Um item conta como categoria menor e ocupa menos espaço."],
    ["Movimento Tático", "[Especialista] PE para ignorar terreno difícil."],
    ["Na Trilha Certa", "[Especialista] Bônus acumulativo ao seguir pistas."],
    ["Nerd", "[Especialista] PE para descobrir informações úteis."],
    ["Ninja Urbano", "[Especialista] Proficiência com armas táticas silenciosas e mais dano."],
    ["Pensamento Ágil", "[Especialista] Ação extra de investigação."],
    ["Perito em Explosivos", "[Especialista] Explosivos mais difíceis de evitar; poupa aliados."],
    ["Primeira Impressão", "[Especialista] Bônus no primeiro teste social com alguém."],
    ["Camuflar Ocultismo", "[Ocultista] Esconde sinais e símbolos de rituais."],
    ["Criar Selo", "[Ocultista] Fabrica selos com rituais que você conhece."],
    ["Envolto em Mistério", "[Ocultista] Bônus para enganar e intimidar leigos."],
    ["Especialista em Elemento", "[Ocultista] DT maior nos rituais de um elemento."],
    ["Ferramentas Paranormais", "[Ocultista] Facilita o uso de itens paranormais."],
    ["Fluxo de Poder", "[Ocultista] Sustenta mais de um efeito ao mesmo tempo."],
    ["Guiado pelo Paranormal", "[Ocultista] PE para uma ação extra de investigação."],
    ["Identificação Paranormal", "[Ocultista] Bônus para identificar criaturas e rituais."],
    ["Improvisar Componentes", "[Ocultista] Encontra componentes ritualísticos improvisados."],
    ["Intuição Paranormal", "[Ocultista] Melhora a ação facilitar investigação."],
    ["Mestre em Elemento", "[Ocultista] Rituais de um elemento custam menos PE."],
    ["Ritual Potente", "[Ocultista] Soma Intelecto ao dano ou cura de rituais."],
    ["Ritual Predileto", "[Ocultista] Um ritual escolhido custa menos PE."],
    ["Tatuagem Ritualística", "[Ocultista] Reduz o custo de rituais pessoais."],
    ["Transcender", "[Geral de classe] Escolha um poder paranormal; não ganha Sanidade nesse aumento de NEX."],
    ["Treinamento em Perícia", "[Geral de classe] Duas perícias sobem de grau (limites por NEX)."],
    ["Expansão de Conhecimento", "[Paranormal - Conhecimento] Aprende um poder de outra classe."],
    ["Percepção Paranormal", "[Paranormal - Conhecimento] Pode rolar de novo dados em testes de investigação."],
    ["Precognição", "[Paranormal - Conhecimento] +2 em Defesa e testes de resistência."],
    ["Sensitivo", "[Paranormal - Conhecimento] Bônus para ler intenções."],
    ["Visão do Oculto", "[Paranormal - Conhecimento] Bônus em Percepção e enxerga no escuro."],
    ["Afortunado", "[Paranormal - Energia] Rola de novo resultados 1."],
    ["Campo Protetor", "[Paranormal - Energia] Ao esquivar, gaste PE para mais Defesa."],
    ["Causalidade Fortuita", "[Paranormal - Energia] Facilita encontrar pistas."],
    ["Golpe de Sorte", "[Paranormal - Energia] Melhora a margem de ameaça."],
    ["Manipular Entropia", "[Paranormal - Energia] PE para forçar um alvo a rolar de novo."],
    ["Encarar a Morte", "[Paranormal - Morte] Limite de PE maior em cenas de ação."],
    ["Escapar da Morte", "[Paranormal - Morte] Evita cair a 0 PV uma vez por cena."],
    ["Potencial Aprimorado", "[Paranormal - Morte] PE extra por NEX."],
    ["Potencial Reaproveitado", "[Paranormal - Morte] Ganha PE temporários ao rolar novamente."],
    ["Surto Temporal", "[Paranormal - Morte] PE para uma ação padrão extra uma vez por cena."],
    ["Anatomia Insana", "[Paranormal - Sangue] Chance de ignorar dano extra de crítico."],
    ["Arma de Sangue", "[Paranormal - Sangue] Cria uma arma natural a partir do corpo."],
    ["Sangue de Ferro", "[Paranormal - Sangue] PV extra por NEX."],
    ["Sangue Fervente", "[Paranormal - Sangue] Bônus em atributo físico quando machucado."],
    ["Sangue Vivo", "[Paranormal - Sangue] Recupera PV quando machucado."],
    ["Aprender Ritual", "[Paranormal] Aprende um ritual novo."],
    ["Resistir a Elemento", "[Paranormal] Resistência a dano de um elemento."],
    ["Saber é Poder", "[Origem] Acadêmico: Em teste com Intelecto, gaste 2 PE para receber +5."],
    ["Técnica Medicinal", "[Origem] Agente de Saúde: Ao curar alguém, some seu Intelecto aos PV recuperados."],
    ["Vislumbres do Passado", "[Origem] Amnésico: Uma vez por sessão, teste de Intelecto para reconhecer pessoas ou lugares do passado; no sucesso, ganha PE temporários e uma informação."],
    ["Magnum Opus", "[Origem] Artista: Uma vez por missão, alguém reconhece sua obra e você ganha bônus em testes sociais contra essa pessoa."],
    ["110%", "[Origem] Atleta: Gaste 2 PE para +5 em perícia de Força ou Agilidade (exceto Luta e Pontaria)."],
    ["Ingrediente Secreto", "[Origem] Chef: No interlúdio, prepare um prato que concede benefícios extras de alimentação."],
    ["O Crime Compensa", "[Origem] Criminoso: Ao fim da missão, guarde um item encontrado; na próxima, ele não conta no limite de itens."],
    ["Traços do Outro Lado", "[Origem] Cultista Arrependido: Recebe um poder paranormal, mas começa com metade da Sanidade."],
    ["Calejado", "[Origem] Desgarrado: +1 PV a cada 5% de NEX."],
    ["Ferramenta Favorita", "[Origem] Engenheiro: Um item à sua escolha (exceto arma) conta como uma categoria abaixo."],
    ["Processo Otimizado", "[Origem] Executivo: Em teste estendido ou análise de documentos, gaste 2 PE para +5."],
    ["Faro para Pistas", "[Origem] Investigador: Uma vez por cena, ao procurar pistas, gaste 1 PE para +5."],
    ["Mão Pesada", "[Origem] Lutador: +2 no dano corpo a corpo."],
    ["Patrocinador da Ordem", "[Origem] Magnata: Seu limite de crédito conta como um nível acima."],
    ["Posição de Combate", "[Origem] Mercenário: No primeiro turno de combate, gaste 2 PE para uma ação de movimento extra."],
    ["Para Bellum", "[Origem] Militar: +2 no dano com armas de fogo."],
    ["Ferramenta de Trabalho", "[Origem] Operário: Uma arma que sirva de ferramenta recebe bônus em ataque, dano e margem de ameaça."],
    ["Patrulha", "[Origem] Policial: +2 na Defesa."],
    ["Acalentar", "[Origem] Religioso: +5 em Religião para acalmar alguém, que recupera um pouco de Sanidade."],
    ["Espírito Cívico", "[Origem] Servidor Público: Ao ajudar em um teste, gaste 1 PE para aumentar o bônus concedido."],
    ["Motor de Busca", "[Origem] T.I.: Com internet, gaste 2 PE para trocar um teste de perícia por Tecnologia (a critério do mestre)."],
    ["Eu Já Sabia", "[Origem] Teórico da Conspiração: Resistência a dano mental igual ao seu Intelecto."],
    ["Desbravador", "[Origem] Trabalhador Rural: Gaste 2 PE para +5 em Adestramento ou Sobrevivência; ignora penalidade de terreno difícil."],
    ["Impostor", "[Origem] Trambiqueiro: Uma vez por cena, gaste 2 PE para trocar um teste de perícia por Enganação."],
    ["Dedicação", "[Origem] Universitário: Recebe PE extra (mais a cada NEX ímpar) e +1 no limite de PE por turno."],
    ["Cicatrizes Psicológicas", "[Origem] Vítima: +1 de Sanidade a cada 5% de NEX."],
    ["A Favorita", "[Trilha: Aniquilador, combatente] NEX 10%. Anote o efeito conforme o livro."],
    ["Técnica Secreta", "[Trilha: Aniquilador, combatente] NEX 40%. Anote o efeito conforme o livro."],
    ["Técnica Sublime", "[Trilha: Aniquilador, combatente] NEX 65%. Anote o efeito conforme o livro."],
    ["Máquina de Matar", "[Trilha: Aniquilador, combatente] NEX 99%. Anote o efeito conforme o livro."],
    ["Inspirar Confiança", "[Trilha: Comandante de Campo, combatente] NEX 10%. Anote o efeito conforme o livro."],
    ["Estrategista", "[Trilha: Comandante de Campo, combatente] NEX 40%. Anote o efeito conforme o livro."],
    ["Brecha na Guarda", "[Trilha: Comandante de Campo, combatente] NEX 65%. Anote o efeito conforme o livro."],
    ["Oficial Comandante", "[Trilha: Comandante de Campo, combatente] NEX 99%. Anote o efeito conforme o livro."],
    ["Técnica Letal", "[Trilha: Guerreiro, combatente] NEX 10%. Anote o efeito conforme o livro."],
    ["Revidar", "[Trilha: Guerreiro, combatente] NEX 40%. Anote o efeito conforme o livro."],
    ["Força Opressora", "[Trilha: Guerreiro, combatente] NEX 65%. Anote o efeito conforme o livro."],
    ["Potência Máxima", "[Trilha: Guerreiro, combatente] NEX 99%. Anote o efeito conforme o livro."],
    ["Iniciativa Aprimorada", "[Trilha: Operações Especiais, combatente] NEX 10%. Anote o efeito conforme o livro."],
    ["Ataque Extra", "[Trilha: Operações Especiais, combatente] NEX 40%. Anote o efeito conforme o livro."],
    ["Surto de Adrenalina", "[Trilha: Operações Especiais, combatente] NEX 65%. Anote o efeito conforme o livro."],
    ["Sempre Alerta", "[Trilha: Operações Especiais, combatente] NEX 99%. Anote o efeito conforme o livro."],
    ["Casca Grossa", "[Trilha: Tropa de Choque, combatente] NEX 10%. Anote o efeito conforme o livro."],
    ["Cai Dentro", "[Trilha: Tropa de Choque, combatente] NEX 40%. Anote o efeito conforme o livro."],
    ["Duro de Matar", "[Trilha: Tropa de Choque, combatente] NEX 65%. Anote o efeito conforme o livro."],
    ["Inquebrável", "[Trilha: Tropa de Choque, combatente] NEX 99%. Anote o efeito conforme o livro."],
    ["Mira de Elite", "[Trilha: Atirador de Elite, especialista] NEX 10%. Anote o efeito conforme o livro."],
    ["Disparo Letal", "[Trilha: Atirador de Elite, especialista] NEX 40%. Anote o efeito conforme o livro."],
    ["Disparo Impactante", "[Trilha: Atirador de Elite, especialista] NEX 65%. Anote o efeito conforme o livro."],
    ["Atirar para Matar", "[Trilha: Atirador de Elite, especialista] NEX 99%. Anote o efeito conforme o livro."],
    ["Ataque Furtivo", "[Trilha: Infiltrador, especialista] NEX 10%. Anote o efeito conforme o livro."],
    ["Gatuno", "[Trilha: Infiltrador, especialista] NEX 40%. Anote o efeito conforme o livro."],
    ["Assassinar", "[Trilha: Infiltrador, especialista] NEX 65%. Anote o efeito conforme o livro."],
    ["Sombra Fugaz", "[Trilha: Infiltrador, especialista] NEX 99%. Anote o efeito conforme o livro."],
    ["Paramédico", "[Trilha: Médico de Campo, especialista] NEX 10%. Anote o efeito conforme o livro."],
    ["Equipe de Trauma", "[Trilha: Médico de Campo, especialista] NEX 40%. Anote o efeito conforme o livro."],
    ["Resgate", "[Trilha: Médico de Campo, especialista] NEX 65%. Anote o efeito conforme o livro."],
    ["Reanimação", "[Trilha: Médico de Campo, especialista] NEX 99%. Anote o efeito conforme o livro."],
    ["Eloquência", "[Trilha: Negociador, especialista] NEX 10%. Anote o efeito conforme o livro."],
    ["Discurso Motivador", "[Trilha: Negociador, especialista] NEX 40%. Anote o efeito conforme o livro."],
    ["Eu Conheço um Cara", "[Trilha: Negociador, especialista] NEX 65%. Anote o efeito conforme o livro."],
    ["Truque de Mestre", "[Trilha: Negociador, especialista] NEX 99%. Anote o efeito conforme o livro."],
    ["Inventário Otimizado", "[Trilha: Técnico, especialista] NEX 10%. Anote o efeito conforme o livro."],
    ["Remendão", "[Trilha: Técnico, especialista] NEX 40%. Anote o efeito conforme o livro."],
    ["Improvisar", "[Trilha: Técnico, especialista] NEX 65%. Anote o efeito conforme o livro."],
    ["Preparado para Tudo", "[Trilha: Técnico, especialista] NEX 99%. Anote o efeito conforme o livro."],
    ["Ampliar Ritual", "[Trilha: Conduíte, ocultista] NEX 10%. Anote o efeito conforme o livro."],
    ["Acelerar Ritual", "[Trilha: Conduíte, ocultista] NEX 40%. Anote o efeito conforme o livro."],
    ["Anular Ritual", "[Trilha: Conduíte, ocultista] NEX 65%. Anote o efeito conforme o livro."],
    ["Canalizar o Medo", "[Trilha: Conduíte, ocultista] NEX 99%. Anote o efeito conforme o livro."],
    ["Poder do Flagelo", "[Trilha: Flagelador, ocultista] NEX 10%. Anote o efeito conforme o livro."],
    ["Abraçar a Dor", "[Trilha: Flagelador, ocultista] NEX 40%. Anote o efeito conforme o livro."],
    ["Absorver Agonia", "[Trilha: Flagelador, ocultista] NEX 65%. Anote o efeito conforme o livro."],
    ["Medo Tangível", "[Trilha: Flagelador, ocultista] NEX 99%. Anote o efeito conforme o livro."],
    ["Saber Ampliado", "[Trilha: Graduado, ocultista] NEX 10%. Anote o efeito conforme o livro."],
    ["Grimório Ritualístico", "[Trilha: Graduado, ocultista] NEX 40%. Anote o efeito conforme o livro."],
    ["Rituais Eficientes", "[Trilha: Graduado, ocultista] NEX 65%. Anote o efeito conforme o livro."],
    ["Conhecendo o Medo", "[Trilha: Graduado, ocultista] NEX 99%. Anote o efeito conforme o livro."],
    ["Mente Sã", "[Trilha: Intuitivo, ocultista] NEX 10%. Anote o efeito conforme o livro."],
    ["Presença Poderosa", "[Trilha: Intuitivo, ocultista] NEX 40%. Anote o efeito conforme o livro."],
    ["Inabalável", "[Trilha: Intuitivo, ocultista] NEX 65%. Anote o efeito conforme o livro."],
    ["Presença do Medo", "[Trilha: Intuitivo, ocultista] NEX 99%. Anote o efeito conforme o livro."],
    ["Lâmina Maldita", "[Trilha: Lâmina Paranormal, ocultista] NEX 10%. Anote o efeito conforme o livro."],
    ["Gladiador Paranormal", "[Trilha: Lâmina Paranormal, ocultista] NEX 40%. Anote o efeito conforme o livro."],
    ["Conjuração Marcial", "[Trilha: Lâmina Paranormal, ocultista] NEX 65%. Anote o efeito conforme o livro."],
    ["Lâmina do Medo", "[Trilha: Lâmina Paranormal, ocultista] NEX 99%. Anote o efeito conforme o livro."]
  ],
  rituais: [
    ["Compreensão Paranormal", "Conhecimento · 1º círculo · 1 PE. Entende linguagens faladas ou escritas."],
    ["Enfeitiçar", "Conhecimento · 1º círculo · 1 PE. O alvo passa a tratar você bem."],
    ["Ouvir os Sussurros", "Conhecimento · 1º círculo · 1 PE. Consulta vozes do Outro Lado."],
    ["Perturbação", "Conhecimento · 1º círculo · 1 PE. Força o alvo a obedecer uma ordem curta."],
    ["Tecer Ilusão", "Conhecimento · 1º círculo · 1 PE. Cria ilusão visual ou sonora."],
    ["Terceiro Olho", "Conhecimento · 1º círculo · 1 PE. Enxerga manifestações paranormais."],
    ["Amaldiçoar Tecnologia", "Energia · 1º círculo · 1 PE. Melhora um acessório ou arma de fogo."],
    ["Coincidência Forçada", "Energia · 1º círculo · 1 PE. Bônus de sorte em testes de perícia."],
    ["Eletrocussão", "Energia · 1º círculo · 1 PE. Descarga elétrica que causa dano."],
    ["Embaralhar", "Energia · 1º círculo · 1 PE. Cópias ilusórias aumentam sua Defesa."],
    ["Luz", "Energia · 1º círculo · 1 PE. Faz um objeto emitir luz."],
    ["Polarização Caótica", "Energia · 1º círculo · 1 PE. Anote o efeito conforme o livro."],
    ["Cicatrização", "Morte · 1º círculo · 1 PE. Recupera PV, envelhecendo o alvo."],
    ["Consumir Manancial", "Morte · 1º círculo · 1 PE. Drena vida ao redor e dá PV temporários."],
    ["Decadência", "Morte · 1º círculo · 1 PE. Dano de Morte pelo toque."],
    ["Definhar", "Morte · 1º círculo · 1 PE. Deixa o alvo fatigado."],
    ["Espirais da Perdição", "Morte · 1º círculo · 1 PE. Anote o efeito conforme o livro."],
    ["Nuvem de Cinzas", "Morte · 1º círculo · 1 PE. Névoa que dá camuflagem."],
    ["Arma Atroz", "Sangue · 1º círculo · 1 PE. Fortalece uma arma corpo a corpo."],
    ["Armadura de Sangue", "Sangue · 1º círculo · 1 PE. Aumenta a Defesa."],
    ["Corpo Adaptado", "Sangue · 1º círculo · 1 PE. Sobrevive em ambientes hostis."],
    ["Distorcer Aparência", "Sangue · 1º círculo · 1 PE. Anote o efeito conforme o livro."],
    ["Fortalecimento Sensorial", "Sangue · 1º círculo · 1 PE. Anote o efeito conforme o livro."],
    ["Ódio Incontrolável", "Sangue · 1º círculo · 1 PE. Anote o efeito conforme o livro."],
    ["Cinerária", "Medo · 1º círculo · 1 PE. Névoa que fortalece rituais na área."],
    ["Amaldiçoar Arma", "Variável · 1º círculo · 1 PE. Arma causa dano extra do elemento escolhido (Conhecimento, Energia, Morte ou Sangue)."],
    ["Aprimorar Mente", "Conhecimento · 2º círculo · 3 PE. Anote o efeito conforme o livro."],
    ["Detecção de Ameaças", "Conhecimento · 2º círculo · 3 PE. Anote o efeito conforme o livro."],
    ["Esconder dos Olhos", "Conhecimento · 2º círculo · 3 PE. Anote o efeito conforme o livro."],
    ["Localização", "Conhecimento · 2º círculo · 3 PE. Anote o efeito conforme o livro."],
    ["Chamas do Caos", "Energia · 2º círculo · 3 PE. Anote o efeito conforme o livro."],
    ["Contenção Fantasmagórica", "Energia · 2º círculo · 3 PE. Anote o efeito conforme o livro."],
    ["Dissonância Acústica", "Energia · 2º círculo · 3 PE. Anote o efeito conforme o livro."],
    ["Sopro do Caos", "Energia · 2º círculo · 3 PE. Anote o efeito conforme o livro."],
    ["Tela de Ruído", "Energia · 2º círculo · 3 PE. Anote o efeito conforme o livro."],
    ["Desacelerar Impacto", "Morte · 2º círculo · 3 PE. Anote o efeito conforme o livro."],
    ["Eco Espiral", "Morte · 2º círculo · 3 PE. Anote o efeito conforme o livro."],
    ["Miasma Entrópico", "Morte · 2º círculo · 3 PE. Anote o efeito conforme o livro."],
    ["Paradoxo", "Morte · 2º círculo · 3 PE. Anote o efeito conforme o livro."],
    ["Velocidade Mortal", "Morte · 2º círculo · 3 PE. Anote o efeito conforme o livro."],
    ["Aprimorar Físico", "Sangue · 2º círculo · 3 PE. Anote o efeito conforme o livro."],
    ["Descarnar", "Sangue · 2º círculo · 3 PE. Abre cortes que sangram."],
    ["Flagelo de Sangue", "Sangue · 2º círculo · 3 PE. Anote o efeito conforme o livro."],
    ["Hemofagia", "Sangue · 2º círculo · 3 PE. Anote o efeito conforme o livro."],
    ["Transfusão Vital", "Sangue · 2º círculo · 3 PE. Anote o efeito conforme o livro."],
    ["Proteção contra Rituais", "Medo · 2º círculo · 3 PE. Anote o efeito conforme o livro."],
    ["Rejeitar Névoa", "Medo · 2º círculo · 3 PE. Anote o efeito conforme o livro."],
    ["Alterar Memória", "Conhecimento · 3º círculo · 6 PE. Anote o efeito conforme o livro."],
    ["Contato Paranormal", "Conhecimento · 3º círculo · 6 PE. Anote o efeito conforme o livro."],
    ["Mergulho Mental", "Conhecimento · 3º círculo · 6 PE. Anote o efeito conforme o livro."],
    ["Vidência", "Conhecimento · 3º círculo · 6 PE. Anote o efeito conforme o livro."],
    ["Convocação Instantânea", "Energia · 3º círculo · 6 PE. Anote o efeito conforme o livro."],
    ["Salto Fantasma", "Energia · 3º círculo · 6 PE. Anote o efeito conforme o livro."],
    ["Transfigurar Água", "Energia · 3º círculo · 6 PE. Anote o efeito conforme o livro."],
    ["Transfigurar Terra", "Energia · 3º círculo · 6 PE. Anote o efeito conforme o livro."],
    ["Âncora Temporal", "Morte · 3º círculo · 6 PE. Anote o efeito conforme o livro."],
    ["Poeira da Podridão", "Morte · 3º círculo · 6 PE. Anote o efeito conforme o livro."],
    ["Tentáculos de Lodo", "Morte · 3º círculo · 6 PE. Anote o efeito conforme o livro."],
    ["Zerar Entropia", "Morte · 3º círculo · 6 PE. Anote o efeito conforme o livro."],
    ["Ferver Sangue", "Sangue · 3º círculo · 6 PE. Anote o efeito conforme o livro."],
    ["Forma Monstruosa", "Sangue · 3º círculo · 6 PE. Anote o efeito conforme o livro."],
    ["Purgatório", "Sangue · 3º círculo · 6 PE. Anote o efeito conforme o livro."],
    ["Vomitar Pestes", "Sangue · 3º círculo · 6 PE. Anote o efeito conforme o livro."],
    ["Dissipar Ritual", "Medo · 3º círculo · 6 PE. Encerra rituais ativos."],
    ["Controle Mental", "Conhecimento · 4º círculo · 10 PE. Domina as ações de um alvo."],
    ["Inexistir", "Conhecimento · 4º círculo · 10 PE. Anote o efeito conforme o livro."],
    ["Possessão", "Conhecimento · 4º círculo · 10 PE. Anote o efeito conforme o livro."],
    ["Alterar Destino", "Energia · 4º círculo · 10 PE. Anote o efeito conforme o livro."],
    ["Deflagração de Energia", "Energia · 4º círculo · 10 PE. Anote o efeito conforme o livro."],
    ["Teletransporte", "Energia · 4º círculo · 10 PE. Leva você e aliados a outro lugar."],
    ["Convocar o Algoz", "Morte · 4º círculo · 10 PE. Anote o efeito conforme o livro."],
    ["Distorção Temporal", "Morte · 4º círculo · 10 PE. Anote o efeito conforme o livro."],
    ["Fim Inevitável", "Morte · 4º círculo · 10 PE. Anote o efeito conforme o livro."],
    ["Capturar o Coração", "Sangue · 4º círculo · 10 PE. Anote o efeito conforme o livro."],
    ["Invólucro de Carne", "Sangue · 4º círculo · 10 PE. Anote o efeito conforme o livro."],
    ["Vínculo de Sangue", "Sangue · 4º círculo · 10 PE. Anote o efeito conforme o livro."],
    ["Canalizar o Medo", "Medo · 4º círculo · 10 PE. Anote o efeito conforme o livro."],
    ["Conhecendo o Medo", "Medo · 4º círculo · 10 PE. Anote o efeito conforme o livro."],
    ["Lâmina do Medo", "Medo · 4º círculo · 10 PE. Anote o efeito conforme o livro."],
    ["Medo Tangível", "Medo · 4º círculo · 10 PE. Anote o efeito conforme o livro."],
    ["Presença do Medo", "Medo · 4º círculo · 10 PE. Anote o efeito conforme o livro."]
  ],
  inventario: [
    ["Coronhada", "Arma simples · Cat. — · Dano 1d4/1d6 · Crítico x2 · Alcance — · impacto · Espaços —"],
    ["Faca", "Arma simples · Cat. 0 · Dano 1d4 · Crítico 19 · Alcance curto · corte · Espaços 1"],
    ["Martelo", "Arma simples · Cat. 0 · Dano 1d6 · Crítico x2 · Alcance — · impacto · Espaços 1"],
    ["Punhal", "Arma simples · Cat. 0 · Dano 1d4 · Crítico x3 · Alcance — · perfuração · Espaços 1"],
    ["Bastão", "Arma simples · Cat. 0 · Dano 1d6/1d8 · Crítico x2 · Alcance — · impacto · Espaços 1"],
    ["Machete", "Arma simples · Cat. 0 · Dano 1d6 · Crítico 19 · Alcance — · corte · Espaços 1"],
    ["Lança", "Arma simples · Cat. 0 · Dano 1d6 · Crítico x2 · Alcance curto · perfuração · Espaços 1"],
    ["Cajado", "Arma simples · Cat. 0 · Dano 1d6/1d6 · Crítico x2 · Alcance — · impacto · Espaços 2"],
    ["Arco", "Arma simples · Cat. 0 · Dano 1d6 · Crítico x3 · Alcance médio · perfuração · Espaços 2"],
    ["Besta", "Arma simples · Cat. 0 · Dano 1d8 · Crítico 19 · Alcance médio · perfuração · Espaços 2"],
    ["Pistola", "Arma simples · Cat. I · Dano 1d12 · Crítico 18 · Alcance curto · balístico · Espaços 1"],
    ["Revólver", "Arma simples · Cat. I · Dano 2d6 · Crítico 19/x3 · Alcance curto · balístico · Espaços 1"],
    ["Fuzil de caça", "Arma simples · Cat. I · Dano 2d8 · Crítico 19/x3 · Alcance médio · balístico · Espaços 2"],
    ["Machadinha", "Arma tática · Cat. 0 · Dano 1d6 · Crítico x3 · Alcance curto · corte · Espaços 1"],
    ["Nunchaku", "Arma tática · Cat. 0 · Dano 1d8 · Crítico x2 · Alcance — · impacto · Espaços 1"],
    ["Corrente", "Arma tática · Cat. 0 · Dano 1d8 · Crítico x2 · Alcance — · impacto · Espaços 1"],
    ["Espada", "Arma tática · Cat. I · Dano 1d8/1d10 · Crítico 19 · Alcance — · corte · Espaços 1"],
    ["Florete", "Arma tática · Cat. I · Dano 1d6 · Crítico 18 · Alcance — · corte · Espaços 1"],
    ["Machado", "Arma tática · Cat. I · Dano 1d8 · Crítico x3 · Alcance — · corte · Espaços 1"],
    ["Maça", "Arma tática · Cat. I · Dano 2d4 · Crítico x2 · Alcance — · impacto · Espaços 1"],
    ["Acha", "Arma tática · Cat. I · Dano 1d12 · Crítico x3 · Alcance — · corte · Espaços 2"],
    ["Gadanho", "Arma tática · Cat. I · Dano 2d4 · Crítico x4 · Alcance — · corte · Espaços 2"],
    ["Katana", "Arma tática · Cat. I · Dano 1d10 · Crítico 19 · Alcance — · corte · Espaços 2"],
    ["Marreta", "Arma tática · Cat. I · Dano 3d4 · Crítico x2 · Alcance — · impacto · Espaços 2"],
    ["Montante", "Arma tática · Cat. I · Dano 2d6 · Crítico 19 · Alcance — · corte · Espaços 2"],
    ["Motosserra", "Arma tática · Cat. I · Dano 3d6 · Crítico x2 · Alcance — · corte · Espaços 2"],
    ["Arco composto", "Arma tática · Cat. I · Dano 1d10 · Crítico x3 · Alcance médio · perfuração · Espaços 2"],
    ["Balestra", "Arma tática · Cat. I · Dano 1d12 · Crítico 19 · Alcance médio · perfuração · Espaços 2"],
    ["Submetralhadora", "Arma tática · Cat. I · Dano 2d6 · Crítico 19/x3 · Alcance curto · balístico · Espaços 1"],
    ["Espingarda", "Arma tática · Cat. I · Dano 4d6 · Crítico x3 · Alcance curto · balístico · Espaços 2"],
    ["Fuzil de assalto", "Arma tática · Cat. II · Dano 2d10 · Crítico 19/x3 · Alcance médio · balístico · Espaços 2"],
    ["Fuzil de precisão", "Arma tática · Cat. III · Dano 2d10 · Crítico 19/x3 · Alcance longo · balístico · Espaços 2"],
    ["Bazuca", "Arma pesada · Cat. III · Dano 10d8 · Crítico x2 · Alcance médio · impacto · Espaços 2"],
    ["Lança-chamas", "Arma pesada · Cat. III · Dano 6d6 · Crítico x2 · Alcance curto · fogo · Espaços 2"],
    ["Metralhadora", "Arma pesada · Cat. II · Dano 2d12 · Crítico 19/x3 · Alcance médio · balístico · Espaços 2"],
    ["Balas curtas", "Munição · Cat. 0 · Espaços 1 · pistolas, revólveres, submetralhadoras"],
    ["Balas longas", "Munição · Cat. I · Espaços 1 · fuzis e metralhadoras"],
    ["Cartuchos", "Munição · Cat. I · Espaços 1 · espingardas"],
    ["Combustível", "Munição · Cat. I · Espaços 1 · lança-chamas"],
    ["Flechas", "Munição · Cat. 0 · Espaços 1 · arcos, bestas, balestra"],
    ["Foguete", "Munição · Cat. I · Espaços 1 · bazuca"],
    ["Granada de atordoamento", "Explosivo · Cat. 0 · Espaços 1 · atordoa"],
    ["Granada de fragmentação", "Explosivo · Cat. I · Espaços 1 · 8d6 perfuração, raio 6 m"],
    ["Granada de fumaça", "Explosivo · Cat. 0 · Espaços 1 · cegueira e camuflagem"],
    ["Granada incendiária", "Explosivo · Cat. I · Espaços 1 · 6d6 fogo, raio 6 m"],
    ["Mina antipessoal", "Explosivo · Cat. I · Espaços 1 · 12d6 perfuração, cone 6 m"],
    ["Proteção leve", "Proteção · Defesa +5 · Cat. I · Espaços 2"],
    ["Proteção pesada", "Proteção · Defesa +10 · Cat. II · Espaços 5"],
    ["Escudo", "Proteção · Defesa +2 · Cat. I · Espaços 2"],
    ["Kit de perícia", "Acessório · Permite usar a perícia sem penalidade"],
    ["Utensílio", "Acessório · Bônus em uma perícia"],
    ["Vestimenta", "Acessório · Bônus em uma perícia enquanto vestida"],
    ["Algemas", "Item operacional · anote categoria e efeito conforme o livro"],
    ["Arpéu", "Item operacional · anote categoria e efeito conforme o livro"],
    ["Bandoleira", "Item operacional · anote categoria e efeito conforme o livro"],
    ["Binóculos", "Item operacional · anote categoria e efeito conforme o livro"],
    ["Bloqueador de sinal", "Item operacional · anote categoria e efeito conforme o livro"],
    ["Cicatrizante", "Item operacional · anote categoria e efeito conforme o livro"],
    ["Corda", "Item operacional · anote categoria e efeito conforme o livro"],
    ["Equipamento de sobrevivência", "Item operacional · anote categoria e efeito conforme o livro"],
    ["Lanterna tática", "Item operacional · anote categoria e efeito conforme o livro"],
    ["Máscara de gás", "Item operacional · anote categoria e efeito conforme o livro"],
    ["Mochila militar", "Item operacional · anote categoria e efeito conforme o livro"],
    ["Óculos de visão térmica", "Item operacional · anote categoria e efeito conforme o livro"],
    ["Pé de cabra", "Item operacional · anote categoria e efeito conforme o livro"],
    ["Pistola de dardos", "Item operacional · anote categoria e efeito conforme o livro"],
    ["Pistola sinalizadora", "Item operacional · anote categoria e efeito conforme o livro"],
    ["Soqueira", "Item operacional · anote categoria e efeito conforme o livro"],
    ["Spray de pimenta", "Item operacional · anote categoria e efeito conforme o livro"],
    ["Taser", "Item operacional · anote categoria e efeito conforme o livro"],
    ["Traje hazmat", "Item operacional · anote categoria e efeito conforme o livro"],
    ["Amarras de elemento", "Item paranormal · anote categoria e efeito conforme o livro"],
    ["Câmera de aura paranormal", "Item paranormal · anote categoria e efeito conforme o livro"],
    ["Componentes ritualísticos", "Item paranormal · anote categoria e efeito conforme o livro"],
    ["Emissor de pulsos paranormais", "Item paranormal · anote categoria e efeito conforme o livro"],
    ["Escuta de ruídos paranormais", "Item paranormal · anote categoria e efeito conforme o livro"],
    ["Medidor de estabilidade da membrana", "Item paranormal · anote categoria e efeito conforme o livro"],
    ["Scanner de manifestação paranormal", "Item paranormal · anote categoria e efeito conforme o livro"]
  ]
};

// nome: [perícias treinadas, poder, resumo]
const ORIGENS = {
  "Acadêmico": [
    "Ciências e Investigação",
    "Saber é Poder",
    "Em teste com Intelecto, gaste 2 PE para receber +5."
  ],
  "Agente de Saúde": [
    "Intuição e Medicina",
    "Técnica Medicinal",
    "Ao curar alguém, some seu Intelecto aos PV recuperados."
  ],
  "Amnésico": [
    "Duas perícias à escolha do mestre",
    "Vislumbres do Passado",
    "Uma vez por sessão, teste de Intelecto para reconhecer pessoas ou lugares do passado; no sucesso, ganha PE temporários e uma informação."
  ],
  "Artista": [
    "Artes e Enganação",
    "Magnum Opus",
    "Uma vez por missão, alguém reconhece sua obra e você ganha bônus em testes sociais contra essa pessoa."
  ],
  "Atleta": [
    "Acrobacia e Atletismo",
    "110%",
    "Gaste 2 PE para +5 em perícia de Força ou Agilidade (exceto Luta e Pontaria)."
  ],
  "Chef": [
    "Fortitude e Profissão",
    "Ingrediente Secreto",
    "No interlúdio, prepare um prato que concede benefícios extras de alimentação."
  ],
  "Criminoso": [
    "Crime e Furtividade",
    "O Crime Compensa",
    "Ao fim da missão, guarde um item encontrado; na próxima, ele não conta no limite de itens."
  ],
  "Cultista Arrependido": [
    "Ocultismo e Religião",
    "Traços do Outro Lado",
    "Recebe um poder paranormal, mas começa com metade da Sanidade."
  ],
  "Desgarrado": [
    "Fortitude e Sobrevivência",
    "Calejado",
    "+1 PV a cada 5% de NEX."
  ],
  "Engenheiro": [
    "Profissão e Tecnologia",
    "Ferramenta Favorita",
    "Um item à sua escolha (exceto arma) conta como uma categoria abaixo."
  ],
  "Executivo": [
    "Diplomacia e Profissão",
    "Processo Otimizado",
    "Em teste estendido ou análise de documentos, gaste 2 PE para +5."
  ],
  "Investigador": [
    "Investigação e Percepção",
    "Faro para Pistas",
    "Uma vez por cena, ao procurar pistas, gaste 1 PE para +5."
  ],
  "Lutador": [
    "Luta e Reflexos",
    "Mão Pesada",
    "+2 no dano corpo a corpo."
  ],
  "Magnata": [
    "Diplomacia e Pilotagem",
    "Patrocinador da Ordem",
    "Seu limite de crédito conta como um nível acima."
  ],
  "Mercenário": [
    "Iniciativa e Intimidação",
    "Posição de Combate",
    "No primeiro turno de combate, gaste 2 PE para uma ação de movimento extra."
  ],
  "Militar": [
    "Pontaria e Tática",
    "Para Bellum",
    "+2 no dano com armas de fogo."
  ],
  "Operário": [
    "Fortitude e Profissão",
    "Ferramenta de Trabalho",
    "Uma arma que sirva de ferramenta recebe bônus em ataque, dano e margem de ameaça."
  ],
  "Policial": [
    "Percepção e Pontaria",
    "Patrulha",
    "+2 na Defesa."
  ],
  "Religioso": [
    "Religião e Vontade",
    "Acalentar",
    "+5 em Religião para acalmar alguém, que recupera um pouco de Sanidade."
  ],
  "Servidor Público": [
    "Intuição e Vontade",
    "Espírito Cívico",
    "Ao ajudar em um teste, gaste 1 PE para aumentar o bônus concedido."
  ],
  "T.I.": [
    "Investigação e Tecnologia",
    "Motor de Busca",
    "Com internet, gaste 2 PE para trocar um teste de perícia por Tecnologia (a critério do mestre)."
  ],
  "Teórico da Conspiração": [
    "Investigação e Ocultismo",
    "Eu Já Sabia",
    "Resistência a dano mental igual ao seu Intelecto."
  ],
  "Trabalhador Rural": [
    "Adestramento e Sobrevivência",
    "Desbravador",
    "Gaste 2 PE para +5 em Adestramento ou Sobrevivência; ignora penalidade de terreno difícil."
  ],
  "Trambiqueiro": [
    "Crime e Enganação",
    "Impostor",
    "Uma vez por cena, gaste 2 PE para trocar um teste de perícia por Enganação."
  ],
  "Universitário": [
    "Atualidades e Investigação",
    "Dedicação",
    "Recebe PE extra (mais a cada NEX ímpar) e +1 no limite de PE por turno."
  ],
  "Vítima": [
    "Reflexos e Vontade",
    "Cicatrizes Psicológicas",
    "+1 de Sanidade a cada 5% de NEX."
  ],
  "Amigo dos Animais": [
    "",
    "",
    ""
  ],
  "Astronauta": [
    "",
    "",
    ""
  ],
  "Chef do Outro Lado": [
    "",
    "",
    ""
  ],
  "Colegial": [
    "",
    "",
    ""
  ],
  "Cosplayer": [
    "",
    "",
    ""
  ],
  "Diplomata": [
    "",
    "",
    ""
  ],
  "Experimento": [
    "",
    "",
    ""
  ],
  "Explorador": [
    "",
    "",
    ""
  ],
  "Fanático por Criaturas": [
    "",
    "",
    ""
  ],
  "Fotógrafo": [
    "",
    "",
    ""
  ],
  "Inventor Paranormal": [
    "",
    "",
    ""
  ],
  "Jovem Místico": [
    "",
    "",
    ""
  ],
  "Legista do Turno da Noite": [
    "",
    "",
    ""
  ],
  "Mateiro": [
    "",
    "",
    ""
  ],
  "Mergulhador": [
    "",
    "",
    ""
  ],
  "Motorista": [
    "",
    "",
    ""
  ],
  "Nerd Entusiasta": [
    "",
    "",
    ""
  ],
  "Profetizado": [
    "",
    "",
    ""
  ],
  "Psicólogo": [
    "",
    "",
    ""
  ],
  "Repórter Investigativo": [
    "",
    "",
    ""
  ]
};

const TRILHAS = {
  "combatente": {
    "Aniquilador": {
      "livro": "Livro base",
      "resumo": "Mais letal com uma arma favorita",
      "hab": [
        "A Favorita",
        "Técnica Secreta",
        "Técnica Sublime",
        "Máquina de Matar"
      ]
    },
    "Comandante de Campo": {
      "livro": "Livro base",
      "resumo": "Coordena e apoia os aliados",
      "hab": [
        "Inspirar Confiança",
        "Estrategista",
        "Brecha na Guarda",
        "Oficial Comandante"
      ]
    },
    "Guerreiro": {
      "livro": "Livro base",
      "resumo": "Golpes fortes corpo a corpo",
      "hab": [
        "Técnica Letal",
        "Revidar",
        "Força Opressora",
        "Potência Máxima"
      ]
    },
    "Operações Especiais": {
      "livro": "Livro base",
      "resumo": "Age antes e faz mais por rodada",
      "hab": [
        "Iniciativa Aprimorada",
        "Ataque Extra",
        "Surto de Adrenalina",
        "Sempre Alerta"
      ]
    },
    "Tropa de Choque": {
      "livro": "Livro base",
      "resumo": "Aguenta dano e segura a linha",
      "hab": [
        "Casca Grossa",
        "Cai Dentro",
        "Duro de Matar",
        "Inquebrável"
      ]
    },
    "Agente Secreto": {
      "livro": "Sobrevivendo ao Horror",
      "resumo": "Usa cobertura oficial para abrir portas",
      "hab": []
    },
    "Caçador": {
      "livro": "Sobrevivendo ao Horror",
      "resumo": "Rastreia e enfrenta criaturas",
      "hab": []
    },
    "Monstruoso": {
      "livro": "Sobrevivendo ao Horror",
      "resumo": "Modifica o corpo com o paranormal",
      "hab": []
    }
  },
  "especialista": {
    "Atirador de Elite": {
      "livro": "Livro base",
      "resumo": "Tiros precisos à distância",
      "hab": [
        "Mira de Elite",
        "Disparo Letal",
        "Disparo Impactante",
        "Atirar para Matar"
      ]
    },
    "Infiltrador": {
      "livro": "Livro base",
      "resumo": "Furtividade e ataques surpresa",
      "hab": [
        "Ataque Furtivo",
        "Gatuno",
        "Assassinar",
        "Sombra Fugaz"
      ]
    },
    "Médico de Campo": {
      "livro": "Livro base",
      "resumo": "Cura e mantém o grupo de pé",
      "hab": [
        "Paramédico",
        "Equipe de Trauma",
        "Resgate",
        "Reanimação"
      ]
    },
    "Negociador": {
      "livro": "Livro base",
      "resumo": "Persuasão, conversa e intimidação",
      "hab": [
        "Eloquência",
        "Discurso Motivador",
        "Eu Conheço um Cara",
        "Truque de Mestre"
      ]
    },
    "Técnico": {
      "livro": "Livro base",
      "resumo": "Equipamentos e consertos",
      "hab": [
        "Inventário Otimizado",
        "Remendão",
        "Improvisar",
        "Preparado para Tudo"
      ]
    },
    "Bibliotecário": {
      "livro": "Sobrevivendo ao Horror",
      "resumo": "Pesquisa para achar respostas",
      "hab": []
    },
    "Muambeiro": {
      "livro": "Sobrevivendo ao Horror",
      "resumo": "Consegue e fabrica equipamentos",
      "hab": []
    },
    "Perseverante": {
      "livro": "Sobrevivendo ao Horror",
      "resumo": "Aguenta a missão até o fim",
      "hab": []
    }
  },
  "ocultista": {
    "Conduíte": {
      "livro": "Livro base",
      "resumo": "Amplia alcance e efeito de rituais",
      "hab": [
        "Ampliar Ritual",
        "Acelerar Ritual",
        "Anular Ritual",
        "Canalizar o Medo"
      ]
    },
    "Flagelador": {
      "livro": "Livro base",
      "resumo": "Usa a própria dor em rituais",
      "hab": [
        "Poder do Flagelo",
        "Abraçar a Dor",
        "Absorver Agonia",
        "Medo Tangível"
      ]
    },
    "Graduado": {
      "livro": "Livro base",
      "resumo": "Aprende e domina mais rituais",
      "hab": [
        "Saber Ampliado",
        "Grimório Ritualístico",
        "Rituais Eficientes",
        "Conhecendo o Medo"
      ]
    },
    "Intuitivo": {
      "livro": "Livro base",
      "resumo": "Mente protegida contra o paranormal",
      "hab": [
        "Mente Sã",
        "Presença Poderosa",
        "Inabalável",
        "Presença do Medo"
      ]
    },
    "Lâmina Paranormal": {
      "livro": "Livro base",
      "resumo": "Une rituais e armas",
      "hab": [
        "Lâmina Maldita",
        "Gladiador Paranormal",
        "Conjuração Marcial",
        "Lâmina do Medo"
      ]
    },
    "Exorcista": {
      "livro": "Sobrevivendo ao Horror",
      "resumo": "Enfrenta possessões e protege os outros",
      "hab": []
    },
    "Parapsicólogo": {
      "livro": "Sobrevivendo ao Horror",
      "resumo": "Estuda o paranormal e cuida da mente do grupo",
      "hab": []
    },
    "Possuído": {
      "livro": "Sobrevivendo ao Horror",
      "resumo": "Divide o corpo com uma entidade",
      "hab": []
    }
  }
};
