import './styles/styles.css';

import headphoImage from './assets/images/headpho.jpg';
import shepImage from './assets/images/shep.jpg';
import tailImage from './assets/images/tail.jpg';

const app = document.getElementById('app');

app.innerHTML = `
  <div class="container">
    <h1>Webpack Project</h1>

    <div class="image-grid">
      <div class="card">
        <img src="${headphoImage}" alt="Headpho">
      </div>

      <div class="card">
        <img src="${shepImage}" alt="Shep">
      </div>

      <div class="card">
        <img src="${tailImage}" alt="Tail">
      </div>
    </div>
  </div>
`;
