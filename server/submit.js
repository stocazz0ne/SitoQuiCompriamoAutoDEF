// submit.js
const axios = require('axios');
require('dotenv').config();

const HUBSPOT_TOKEN = process.env.HUBSPOT_TOKEN;

// Validazione dei dati
function validateData(data) {
  if (!data.firstname || !data.lastname || !data.email) {
    throw new Error('Campi obbligatori mancanti');
  }
  
  // Validazione email con regex semplice
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    throw new Error('Formato email non valido');
  }
}

async function submitToHubSpot(data) {
  try {
    // Valida i dati prima dell'invio
    validateData(data);
    
    // Prepara il messaggio con i dettagli dell'auto
    const autoDetails = `
Marca: ${data.marca}
Modello: ${data.modello}
Anno: ${data.anno}
Chilometri: ${data.chilometri}
Condizioni: ${data.condizioni}
Note: ${data.note || 'Nessuna nota'}`;

    // Assicurati che tutte le proprietà siano stringhe valide
    // Assicura conversione esplicita a stringa
    const properties = {
      firstname: String(data.firstname || ''),
      lastname: String(data.lastname || ''),
      email: String(data.email || ''),
      phone: String(data.phone || ''),
      car_brand: String(data.marca || ''),
      car_model: String(data.modello || ''),
      car_year: String(data.anno || ''),
      car_mileage: String(data.chilometri || ''),
      car_condition: String(data.condizioni || ''),
      notes: String(data.note || ''),
      message: String(autoDetails || '')
    };

    const response = await axios.post(
      'https://api.hubapi.com/crm/v3/objects/contacts',
      { properties },
      {
        headers: {
          Authorization: `Bearer ${HUBSPOT_TOKEN}`,
          'Content-Type': 'application/json'
        }
      }
    );
    return response.data;
  } catch (error) {
    console.error('Errore durante invio a HubSpot:', error.response?.data || error.message);
    throw error;
  }
}

module.exports = { submitToHubSpot };