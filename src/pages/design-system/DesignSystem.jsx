import "./DesignSystem.css";
import BuddyAssistant from "../../components/buddy/BuddyAssistant";
function DesignSystem() {
  return (
    <main className="design-page">
      <header className="design-header">
        <div>
          <span className="design-label">EDUPLAY COMPONENT LIBRARY</span>
          <h1>Design System</h1>
          <p>
      <h1></h1>      A colorful and friendly design system for learning,
            playing and growing.
          </p>
        </div>

        <div className="design-logo">🎮 EduPlay</div>
      </header>

      {/* Colors */}
      <section className="design-section">
        <h2>01. Brand Colors</h2>
        <p className="section-description">
          Our primary and supporting colors.
        </p>

        <div className="color-grid">
          <div className="color-item">
            <div className="color-box purple"></div>
            <strong>Primary</strong>
            <span>#6C63FF</span>
          </div>

          <div className="color-item">
            <div className="color-box yellow"></div>
            <strong>Yellow</strong>
            <span>#FFB84D</span>
          </div>

          <div className="color-item">
            <div className="color-box green"></div>
            <strong>Green</strong>
            <span>#47CFA0</span>
          </div>

          <div className="color-item">
            <div className="color-box pink"></div>
            <strong>Pink</strong>
            <span>#FF7C91</span>
          </div>

          <div className="color-item">
            <div className="color-box blue"></div>
            <strong>Blue</strong>
            <span>#65B9FF</span>
          </div>
        </div>
      </section>

      {/* Typography */}
      <section className="design-section">
        <h2>02. Typography</h2>
        <p className="section-description">
          Clear and friendly typography using Nunito.
        </p>

        <div className="typography-preview">
          <h1>Learn, Play, and Grow!</h1>
          <h2>Discover Something New</h2>
          <h3>Explore Educational Games</h3>
          <p>
            Every game is an opportunity to learn something
            exciting and develop new skills.
          </p>
          <small>Small supporting information · 14px</small>
        </div>
      </section>

      {/* Buttons */}
      <section className="design-section">
        <h2>03. Buttons</h2>
        <p className="section-description">
          Buttons for important and secondary actions.
        </p>

        <div className="button-preview">
          <button className="btn-primary">
            Start Playing 🚀
          </button>

          <button className="btn-secondary">
            Explore Games
          </button>

          <button className="btn-success">
            Collect Reward ⭐
          </button>
        </div>
      </section>

      {/* Cards */}
      <section className="design-section">
        <h2>04. Game Cards</h2>
        <p className="section-description">
          Reusable cards for different learning activities.
        </p>

        <div className="game-grid">
          <article className="ui-card preview-game-card">
            <div className="game-art math-art">🔢</div>
            <span className="ui-badge">Mathematics</span>
            <h3>Math Magic</h3>
            <p>Make numbers your new superpower!</p>
            <button className="btn-primary card-button">
              Play Now
            </button>
          </article>

          <article className="ui-card preview-game-card">
            <div className="game-art memory-art">🧩</div>
            <span className="ui-badge badge-green">Memory</span>
            <h3>Memory Match</h3>
            <p>Find pairs and train your memory.</p>
            <button className="btn-primary card-button">
              Play Now
            </button>
          </article>

          <article className="ui-card preview-game-card">
            <div className="game-art word-art">📚</div>
            <span className="ui-badge badge-pink">English</span>
            <h3>Word Explorer</h3>
            <p>Discover exciting new words.</p>
            <button className="btn-primary card-button">
              Play Now
            </button>
          </article>
        </div>
      </section>

      {/* Progress */}
      <section className="design-section">
        <h2>05. Progress Indicators</h2>
        <p className="section-description">
          Friendly visual feedback for learning progress.
        </p>

        <div className="progress-demo">
          <div className="progress-heading">
            <strong>Mathematics</strong>
            <strong>75%</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: "75%" }}
            ></div>
          </div>

          <div className="progress-heading">
            <strong>English</strong>
            <strong>60%</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill progress-green"
              style={{ width: "60%" }}
            ></div>
          </div>
        </div>
      </section>

      {/* Rewards */}
      <section className="design-section">
        <h2>06. Rewards & Badges</h2>
        <p className="section-description">
          Celebrate learning achievements.
        </p>

        <div className="reward-grid">
          <div className="reward-card">
            <span>⭐</span>
            <strong>First Star</strong>
            <small>First game completed</small>
          </div>

          <div className="reward-card">
            <span>🏆</span>
            <strong>Math Champion</strong>
            <small>10 math challenges completed</small>
          </div>

          <div className="reward-card">
            <span>🚀</span>
            <strong>Explorer</strong>
            <small>Explore new learning worlds</small>
          </div>
        </div>
      </section>

      <footer className="design-footer">
        <strong>EduPlay</strong>
        <p>Learn, Play, and Grow! 🎓</p>
      </footer>
      <BuddyAssistant />
    </main>
  );
}

export default DesignSystem;
