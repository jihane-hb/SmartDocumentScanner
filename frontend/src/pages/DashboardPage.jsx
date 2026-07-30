import FeatureCard from "../components/FeatureCard.jsx";
import Header from "../components/Header.jsx";
import UploadCard from "../components/UploadCard.jsx";

function DashboardPage() {
  function scrollToSection(sectionId) {
    document
      .getElementById(sectionId)
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <main className="dashboard-page">
      <Header />

      <section className="hero">
        <p className="eyebrow">
          AI Document Intelligence Platform
        </p>

        <h1>
          Turn documents into
          <span> structured intelligence.</span>
        </h1>

        <p className="hero-description">
          Scan documents, extract important information and organize
          the results using OCR and artificial intelligence.
        </p>

        <div className="hero-actions">
          <button
            className="primary-button"
            type="button"
            onClick={() => scrollToSection("scanner")}
          >
            Start scanning
          </button>

          <button
            className="secondary-button"
            type="button"
            onClick={() => scrollToSection("dashboard")}
          >
            View dashboard
          </button>
        </div>
      </section>

      <section className="feature-grid" id="features">
        <FeatureCard
          number="01"
          title="Smart scanning"
          description="Upload an image or capture a document using the device camera."
        />

        <FeatureCard
          number="02"
          title="AI extraction"
          description="Extract names, dates, identifiers, addresses and other important fields."
        />

        <FeatureCard
          number="03"
          title="Document intelligence"
          description="Classify, validate, save, search and export processed documents."
        />
      </section>

      <section className="user-dashboard" id="dashboard">
        <div className="section-heading">
          <p className="eyebrow">Your workspace</p>

          <h2>Everything the user needs in one place</h2>

          <p>
            Follow processed documents, review AI results and quickly
            continue recent work.
          </p>
        </div>

        <div className="dashboard-stats">
          <article className="stat-card">
            <span>Total documents</span>
            <strong>0</strong>
            <small>Your processed documents will appear here.</small>
          </article>

          <article className="stat-card">
            <span>Average confidence</span>
            <strong>—</strong>
            <small>AI confidence will be calculated after analysis.</small>
          </article>

          <article className="stat-card">
            <span>Documents today</span>
            <strong>0</strong>
            <small>Scans completed during the current day.</small>
          </article>

          <article className="stat-card">
            <span>Fields extracted</span>
            <strong>0</strong>
            <small>Names, dates, identifiers and other fields.</small>
          </article>
        </div>

        <div className="dashboard-content">
          <article className="recent-documents">
            <div className="dashboard-card-heading">
              <div>
                <p className="small-label">Recent activity</p>
                <h3>Recent documents</h3>
              </div>

              <button
                type="button"
                className="text-button"
                onClick={() => scrollToSection("scanner")}
              >
                Scan a document
              </button>
            </div>

            <div className="empty-state">
              <span className="empty-state-icon">+</span>

              <h4>No documents processed yet</h4>

              <p>
                Upload your first document to see its OCR results,
                extracted information and confidence score here.
              </p>

              <button
                className="primary-button"
                type="button"
                onClick={() => scrollToSection("scanner")}
              >
                Upload first document
              </button>
            </div>
          </article>

          <aside className="quick-actions">
            <p className="small-label">Quick actions</p>
            <h3>Start a new task</h3>

            <button
              type="button"
              onClick={() => scrollToSection("scanner")}
            >
              <span>01</span>
              Upload a document
            </button>

            <button type="button" disabled>
              <span>02</span>
              Scan with camera
              <small>Coming next</small>
            </button>

            <button type="button" disabled>
              <span>03</span>
              Search documents
              <small>Available with history</small>
            </button>

            <button type="button" disabled>
              <span>04</span>
              Export results
              <small>JSON, Excel and PDF</small>
            </button>
          </aside>
        </div>
      </section>

      <UploadCard />

      <section className="about-section" id="about">
        <div className="about-content">
          <div>
            <p className="eyebrow">About SmartDoc AI</p>

            <h2>
              More than an OCR application
            </h2>

            <p>
              SmartDoc AI is designed to transform unstructured documents
              into reliable and editable information. The platform combines
              image processing, OCR and artificial intelligence to help users
              reduce manual data entry.
            </p>

            <p>
              Later, the system will support PaddleOCR, Ollama, YOLO,
              document classification, field validation, history and export.
            </p>
          </div>

          <div className="benefits-grid">
            <article>
              <strong>Faster processing</strong>
              <p>
                Reduce the time spent manually copying information.
              </p>
            </article>

            <article>
              <strong>Editable results</strong>
              <p>
                Users can review and correct every detected field.
              </p>
            </article>

            <article>
              <strong>AI validation</strong>
              <p>
                Detect missing, uncertain or incorrectly formatted fields.
              </p>
            </article>

            <article>
              <strong>Structured exports</strong>
              <p>
                Prepare results for JSON, Excel, CSV and PDF.
              </p>
            </article>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div>
          <strong>SmartDoc AI</strong>
          <span>Intelligent Document Processing Platform</span>
        </div>

        <p>React · Flask · PaddleOCR · Ollama · YOLO</p>
      </footer>
    </main>
  );
}

export default DashboardPage;