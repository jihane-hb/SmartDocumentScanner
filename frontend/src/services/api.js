const API_BASE_URL = "http://127.0.0.1:5000/api";

export async function checkBackendHealth() {
  const response = await fetch(`${API_BASE_URL}/health`);

  if (!response.ok) {
    throw new Error("Le backend a retourné une erreur.");
  }

  return response.json();
}

export async function analyzeDocument(file) {
  const formData = new FormData();
  formData.append("document", file);

  let response;

  try {
    response = await fetch(`${API_BASE_URL}/documents/analyze`, {
      method: "POST",
      body: formData,
    });
  } catch {
    throw new Error(
      "Impossible de contacter Flask. Lancez le backend avec python run.py."
    );
  }

  let data;

  try {
    data = await response.json();
  } catch {
    throw new Error("Le backend a retourné une réponse invalide.");
  }

  if (!response.ok) {
    throw new Error(data.message || "L'analyse du document a échoué.");
  }

  return data;
}