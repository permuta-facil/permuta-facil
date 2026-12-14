/*
 * PERMUTA FÁCIL — configuração do aplicativo
 * Preencha os campos abaixo seguindo o passo a passo (Firebase e Apps Script).
 * Estes dados NÃO são secretos: podem ficar públicos no GitHub.
 */
self.PERMUTA_CONFIG = {

  // 1) Endereço do Apps Script (Implantar › Gerenciar implantações › URL do app da Web — termina em /exec)
  api: 'https://script.google.com/macros/s/AKfycbyrqOpP-Z4YWtXgV_PkrJG9mFeYGPzoFCBdW61rDluSVu12Le4zUMykOj3yGG5qhtO5WQ/exec',

  // 2) Firebase › Configurações do projeto › Geral › Seus apps › Configuração do SDK (objeto firebaseConfig)
  firebase: {
    apiKey: 'AIzaSyAlaKCx4aK52M2km-VblJkIT1zxLqmtupM',
    authDomain: 'permuta-facil-fbba9.firebaseapp.com',
    projectId: 'permuta-facil-fbba9',
    storageBucket: 'permuta-facil-fbba9.firebasestorage.app',
    messagingSenderId: '1008174784239',
    appId: '1:1008174784239:web:1d029456231e65dd41451a'
  },

  // 3) Firebase › Configurações do projeto › Cloud Messaging › Certificados push da Web › Par de chaves (chave pública)
  vapidKey: 'BOZW1UEpCayO2U7UjhWa5hgvT2X5gv1xoukhxbf4AApyk3RvwRY-tj3RjzVuiaaslijm9pEuLR2jq09N7lXEoY0'
};
