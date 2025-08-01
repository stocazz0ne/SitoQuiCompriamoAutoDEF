// submit.js
const axios = require('axios');

const HUBSPOT_TOKEN = 'pat-eu1-839fa3a2-ea66-4209-b757-392f7a840a17'; // 👉 sostituiscilo col tuo token

async function submitToHubSpot(data) {
  try {
    // Validate required fields
    if (!data.email) {
      throw new Error('Email is required');
    }

    // Prima creiamo il contatto
    const contactResponse = await axios.post(
      'https://api.hubapi.com/crm/v3/objects/contacts',
      {
        properties: {
          firstname: data.firstname || '',
          lastname: data.lastname || '',
          email: data.email
        }
      },
      {
        headers: {
          Authorization: `Bearer ${HUBSPOT_TOKEN}`,
          'Content-Type': 'application/json'
        }
      }
    );

    // Se c'è un messaggio, lo aggiungiamo come nota
    if (data.message) {
      await axios.post(
        'https://api.hubapi.com/crm/v3/objects/notes',
        {
          properties: {
            hs_note_body: data.message,
            hs_timestamp: Date.now()
          },
          associations: [
            {
              to: contactResponse.data.id,
              types: [{
                associationCategory: "HUBSPOT_DEFINED",
                associationTypeId: "202"
              }]
            }
          ]
        },
        {
          headers: {
            Authorization: `Bearer ${HUBSPOT_TOKEN}`,
            'Content-Type': 'application/json'
          }
        }
      );
    }

    return contactResponse.data;
  } catch (error) {
    console.error('Error submitting to HubSpot:', error.response?.data || error.message);
    throw error;
  }
}

module.exports = { submitToHubSpot };