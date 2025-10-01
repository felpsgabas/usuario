document.addEventListener('DOMContentLoaded', function () {
    // Verifica se o usuário está logado
    if (localStorage.getItem('userLoggedIn') !== 'true') {
      alert('Você precisa fazer login para acessar esta área.');
      window.location.href = 'index.html'; // Redireciona para home
      return;
    }
  
    // Pega os dados do usuário do localStorage
    const userName = localStorage.getItem('userName') || 'Usuário';
    const userEmail = localStorage.getItem('userEmail') || 'usuario@email.com';
    const joinDate = localStorage.getItem('joinDate') || '01/01/2024';
    const totalDoacoes = localStorage.getItem('totalDoacoes') || '0';
    const familiasAjudadas = localStorage.getItem('familiasAjudadas') || '0';
    const avaliacaoMedia = localStorage.getItem('avaliacaoMedia') || '0';
  
    // Atualiza os elementos da página com os dados do usuário
    document.getElementById('user-name').textContent = userName;
    document.getElementById('user-email').textContent = userEmail;
    document.getElementById('join-date').textContent = joinDate;
    document.getElementById('total-doacoes').textContent = totalDoacoes;
    document.getElementById('familias-ajudadas').textContent = familiasAjudadas;
    document.getElementById('avaliacao-media').textContent = avaliacaoMedia;
  
    // Função para logout: limpa localStorage e redireciona para home
    function handleLogout() {
      localStorage.removeItem('userLoggedIn');
      localStorage.removeItem('userName');
      localStorage.removeItem('userEmail');
      localStorage.removeItem('joinDate');
      localStorage.removeItem('totalDoacoes');
      localStorage.removeItem('familiasAjudadas');
      localStorage.removeItem('avaliacaoMedia');
  
      alert('Logout realizado! Até logo!');
      window.location.href = 'index.html';
    }
  
    // Adiciona event listeners para os botões de logout (desktop e mobile)
    const logoutButtons = [
      document.getElementById('logout-btn'),
      document.getElementById('mobile-logout-btn'),
      document.getElementById('profile-logout-btn'),
    ];
  
    logoutButtons.forEach((btn) => {
      if (btn) {
        btn.addEventListener('click', handleLogout);
      }
    });
  
    // Controle do menu mobile (hamburger)
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
  
    if (mobileMenuBtn && mobileMenu) {
      mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        mobileMenuBtn.classList.toggle('active');
      });
  
      // Fecha o menu ao clicar em um link do menu mobile
      mobileMenu.querySelectorAll('a, button').forEach((link) => {
        link.addEventListener('click', () => {
          mobileMenu.classList.remove('active');
          mobileMenuBtn.classList.remove('active');
        });
      });
  
      // Fecha o menu ao redimensionar para desktop
      window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
          mobileMenu.classList.remove('active');
          mobileMenuBtn.classList.remove('active');
        }
      });
    }
  
    // (Opcional) Ações rápidas - exibir alertas ao clicar
    document.querySelectorAll('.action-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.getAttribute('data-action') || 'ação';
        alert(`Você clicou na ${action}!`);
      });
    });
  
    // (Opcional) Botões "Detalhes" das doações agendadas
    document.querySelectorAll('.btn-sm').forEach((btn) => {
      btn.addEventListener('click', () => {
        alert('Detalhes da doação abertos!');
      });
    });
  });