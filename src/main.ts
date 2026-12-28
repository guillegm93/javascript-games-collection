import './style.css'

const app = document.querySelector<HTMLDivElement>('#app')

if(!app){
  throw new Error('No se ha encontrado el contenedor principal de la aplicacion')
}

app.innerHTML = `
  <header class="main-header">
    <div class="brand">
      <h1>JAVASCRIPT GAMES</h1>
      <span>COLLECTION</span>
    <div>
    
    <div class="header-label">
      <span class="status-dot"></span>
      ARCADE PLATFORM
    </div>
  </header>
  
  <main class="main-content">
    <section class="welcome-section">
      <span class="section-tag">TU ESPACIO DE JUEGOS</span>
      <h2>Tu coleccion de videojuegos</h2>
      <p>Clasicos arcade, reinventados. Elige tu proximo desafio.</p>
    </section>
    
    <section class="games-section">
      <div class="section-heading">
        <h3>Mis videojuegos</h3>
        <span>03 JUEGOS</span>
      </div>
      
      <div class="games-grid">
        <article class="game-card">
          <div class="game-art snake-art">
            <span class="game-symbol">S</span>
            <span class="game-category">ARCADE</span>
          </div>
          
          <div class="game-info">
            <div class="game-title">
              <h4>Snake</h4>
              <span class="game-number">01</span>
            </div>
            
            <p>Recoge objetos, crece y evita chocar.</p>
            
            <div class="game-footer">
              <span class="game-status development">En desarrollo</span>
              <button class="game-button" disabled>
                Proximamente
              </button>
            </div>
          </div>
        </article>
        
        <article class="game-card">
          <div class="game-art tetris-art">
            <span class="game-symbol">T</span>
            <span class="game-category">PUZZLE</span>
          </div>
          
          <div class="game-info">
            <div class="game-title">
              <h4>Tetris</h4>
              <span class="game-number">02</span>
            </div>
            
            <p>Encaja las piezas y completa lineas.</p>
            
            <div class="game-footer">
              <span class="game-status pending">Pendiente</span>
              <button class="game-button" disabled>
                Proximamente
              </button>
            </div>
          </div>
        </article>
        
        <article class="game-card">
          <div class="game-art space-art">
            <span class="game-symbol">SI</span>
            <span class="game-category">SHOOTER</span>
          </div>

          <div class="game-info">
            <div class="game-title">
              <h4>Space Invaders</h4>
              <span class="game-number">03</span>
            </div>

            <p>Defiende la galaxia de las invasiones.</p>

            <div class="game-footer">
              <span class="game-status pending">Pendiente</span>
              <button class="game-button" disabled>
                Proximamente
              </button>
            </div>
          </div>
        </article>

      </div>
    </section>
  </main>

  <footer class="main-footer">
    <span>JAVASCRIPT GAMES COLLECTION</span>
    <span>DESARROLLADO CON TYPESCRIPT Y PHASER</span>
  </footer>
`