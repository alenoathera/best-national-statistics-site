// Indonesia in Numbers — Main Router & Application Boot
import {
  renderOverview,
  renderPeople,
  renderEconomy,
  renderJobs,
  renderHealth,
  renderSources,
} from './views.js';

const routes = {
  '#/': renderOverview,
  '#/people': renderPeople,
  '#/economy': renderEconomy,
  '#/jobs': renderJobs,
  '#/health': renderHealth,
  '#/sources': renderSources,
};

function updateActiveNav(activeHash) {
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    const route = link.getAttribute('data-route');
    if (route === activeHash || (activeHash === '' && route === '#/')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

function handleRoute() {
  const hash = window.location.hash || '#/';
  const appContainer = document.getElementById('app');
  if (!appContainer) return;

  const renderView = routes[hash] || renderOverview;
  appContainer.innerHTML = '';
  renderView(appContainer);
  updateActiveNav(hash);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', handleRoute);
window.addEventListener('DOMContentLoaded', handleRoute);

// If already loaded when script executes
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  handleRoute();
}
