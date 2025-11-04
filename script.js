let modelo;

async function cargarModelo() {
  document.getElementById("resultado").innerText = "Cargando modelo...";
  modelo = await tf.loadGraphModel('modelo_js/model.json');
  document.getElementById("resultado").innerText = "✅ Modelo cargado. Listo para predecir.";
}

async function predecir() {
  if (!modelo) {
    document.getElementById("resultado").innerText = "Primero espera que cargue el modelo...";
    return;
  }

  const pages = parseFloat(document.getElementById("pages").value);
  const ratings = parseFloat(document.getElementById("ratings").value);
  const reviews = parseFloat(document.getElementById("reviews").value);

  if (isNaN(pages) || isNaN(ratings) || isNaN(reviews)) {
    document.getElementById("resultado").innerText = "⚠️ Ingresa valores válidos.";
    return;
  }

  // Crear tensor con las 3 entradas
  const entrada = tf.tensor2d([[pages, ratings, reviews]]);
  const prediccion = modelo.predict(entrada);
  const valor = await prediccion.data();

  document.getElementById("resultado").innerText =
    "⭐ Rating estimado: " + valor[0].toFixed(2);
}

// Carga automática del modelo al abrir la página
cargarModelo();
