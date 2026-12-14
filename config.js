/*
 * PERMUTA FÁCIL — configuração do aplicativo
 * Preencha os campos abaixo seguindo o passo a passo (Firebase e Apps Script).
 * Estes dados NÃO são secretos: podem ficar públicos no GitHub.
 */
self.PERMUTA_CONFIG = {

  // 1) Endereço do Apps Script (Implantar › Gerenciar implantações › URL do app da Web — termina em /exec)
  api: 'COLE_AQUI_O_ENDERECO_QUE_TERMINA_EM_/exec',

  // 2) Firebase › Configurações do projeto › Geral › Seus apps › Configuração do SDK (objeto firebaseConfig)
  firebase: {
    apiKey: '',
    authDomain: '',
    projectId: '',
    storageBucket: '',
    messagingSenderId: '',
    appId: ''
  },

  // 3) Firebase › Configurações do projeto › Cloud Messaging › Certificados push da Web › Par de chaves (chave pública)
  vapidKey: ''
};
