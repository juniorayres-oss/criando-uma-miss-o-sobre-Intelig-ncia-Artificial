body {
    background-color: #1a1a2e;
    color: #ffffff;
    font-family: Arial, sans-serif;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    margin: 0;
  }
  
  .caixa-principal {
    background-color: #16213e;
    width: 90%;
    max-width: 600px;
    padding: 20px;
    border-radius: 10px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
    text-align: center;
  }
  
  .caixa-perguntas {
    font-size: 1.2rem;
    margin-bottom: 20px;
  }
  
  .caixa-alternativas {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  
  button {
    background-color: #0f3460;
    color: white;
    border: none;
    padding: 12px;
    border-radius: 5px;
    cursor: pointer;
    font-size: 1rem;
    transition: background 0.3s;
  }
  
  button:hover {
    background-color: #e94560;
  }
  
  .caixa-resultado {
    margin-top: 20px;
    font-style: italic;
  }