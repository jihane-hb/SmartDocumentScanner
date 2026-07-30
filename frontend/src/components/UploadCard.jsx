import { useEffect, useRef, useState } from "react";

import { analyzeDocument } from "../services/api";

function UploadCard() {
  const inputRef = useRef(null);

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [message, setMessage] = useState("");
  const [detectedText, setDetectedText] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  function selectFile(file) {
    setMessage("");
    setDetectedText([]);

    if (!file) {
      return;
    }

    const acceptedTypes = ["image/png", "image/jpeg"];

    if (!acceptedTypes.includes(file.type)) {
      setMessage("Choisissez une image PNG, JPG ou JPEG.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setMessage("Le document doit être inférieur à 10 Mo.");
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  }

  function handleInputChange(event) {
    selectFile(event.target.files?.[0]);
    event.target.value = "";
  }

  function handleDrop(event) {
    event.preventDefault();
    selectFile(event.dataTransfer.files?.[0]);
  }

  async function handleAnalyze() {
    if (!selectedFile) {
      setMessage("Sélectionnez d'abord un document.");
      return;
    }

    setIsAnalyzing(true);
    setMessage("");
    setDetectedText([]);

    try {
      const data = await analyzeDocument(selectedFile);

      setDetectedText(Array.isArray(data.text) ? data.text : []);
      setMessage("Document analysé avec succès.");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Une erreur est survenue pendant l'analyse."
      );
    } finally {
      setIsAnalyzing(false);
    }
  }

  function handleRemoveFile() {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setSelectedFile(null);
    setPreviewUrl("");
    setMessage("");
    setDetectedText([]);
  }

  return (
    <section className="upload-section" id="scanner">
      <div className="section-heading">
        <p className="eyebrow">Scanner intelligent</p>
        <h2>Importer et analyser un document</h2>
        <p>
          Choisissez une image claire. Le système extraira automatiquement le
          texte grâce à PaddleOCR.
        </p>
      </div>

      <div
        className="upload-card"
        onDragOver={(event) => event.preventDefault()}
        onDrop={handleDrop}
      >
        {!previewUrl ? (
          <button
            className="drop-zone"
            type="button"
            onClick={() => inputRef.current?.click()}
          >
            <span className="upload-icon">↑</span>
            <strong>Choisir ou déposer un document</strong>
            <small>PNG, JPG ou JPEG — maximum 10 Mo</small>
          </button>
        ) : (
          <div className="preview-area">
            <img src={previewUrl} alt="Aperçu du document" />

            <div className="file-details">
              <strong>{selectedFile?.name}</strong>
              <span>
                {selectedFile
                  ? `${(selectedFile.size / 1024 / 1024).toFixed(2)} Mo`
                  : ""}
              </span>
            </div>
          </div>
        )}

        <input
          ref={inputRef}
          type="file"
          accept=".png,.jpg,.jpeg,image/png,image/jpeg"
          hidden
          onChange={handleInputChange}
        />

        <div className="upload-actions">
          <button
            className="secondary-button"
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={isAnalyzing}
          >
            Choisir un autre fichier
          </button>

          {selectedFile && (
            <button
              className="secondary-button"
              type="button"
              onClick={handleRemoveFile}
              disabled={isAnalyzing}
            >
              Supprimer
            </button>
          )}

          <button
            className="primary-button"
            type="button"
            disabled={!selectedFile || isAnalyzing}
            onClick={handleAnalyze}
          >
            {isAnalyzing ? "Analyse en cours..." : "Analyser le document"}
          </button>
        </div>

        {message && <p className="upload-message">{message}</p>}

        {detectedText.length > 0 && (
          <div className="ocr-result">
            <div className="ocr-result-header">
              <div>
                <p className="eyebrow">Résultat OCR</p>
                <h3>Texte détecté</h3>
              </div>

              <span>{detectedText.length} ligne(s)</span>
            </div>

            <div className="ocr-text">
              {detectedText.map((line, index) => (
                <p key={`${line}-${index}`}>{line}</p>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default UploadCard;