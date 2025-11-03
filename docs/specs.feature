Feature: Triagem de tickets no Gestor de Prioridade

  Scenario: Classificar ticket PREMIUM com palavra crítica
    Given que eu crio um ticket "PREMIUM" com a descrição "sistema parado"
    When eu processo a fila pendente
    Then o ticket deve aparecer na lista classificada com urgência "CRITICA"

  Scenario: Classificar ticket GRATUITO com palavra "lento"
    Given que eu crio um ticket "GRATUITO" com a descrição "sistema lento"
    When eu processo a fila pendente
    Then o ticket deve aparecer na lista classificada com urgência "BAIXA"
