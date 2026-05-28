async function generateImage(promptText) {

  const response = await fetch(
    "https://image-api.adinahmad2291.workers.dev",
    {
      method: "POST",
      mode: "cors",
      headers: {
        "Authorization": "Bearer 12345678",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt: promptText
      }),
    }
  );

  if (!response.ok) {
    throw new Error("API Error");
  }

  return await response.blob();
}

async function generateStoryboard() {

  const prompt = document.getElementById("prompt").value;

  const character = document.getElementById("character").value;

  const scenes = parseInt(
    document.getElementById("scenes").value
  );

  const preview = document.getElementById("preview");

  preview.innerHTML = `
    <h2>Generating...</h2>
  `;

  const grid = document.createElement("div");

  grid.className = "storyboard-grid";

  try {

    for(let i=1;i<=scenes;i++){

      const fullPrompt = `
        ${prompt}
        ${character}
        Scene ${i}
        cinematic lighting
        pixar style
      `;

      const blob = await generateImage(fullPrompt);

      const imageUrl = URL.createObjectURL(blob);

      const card = document.createElement("div");

      card.className = "scene-card";

      card.innerHTML = `
        <img src="${imageUrl}">
        <p>Scene ${i}</p>
      `;

      grid.appendChild(card);
    }

    preview.innerHTML = "";

    preview.appendChild(grid);

  } catch(err){

    preview.innerHTML = `
      <h2>Error</h2>
      <p>${err.message}</p>
    `;
  }
}
