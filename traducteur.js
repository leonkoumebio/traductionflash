import { GoogleGenAI } from "@google/genai";

// Remplace TA_CLE_API par la clé secrète de ton projet Google AI Studio
const ai = new GoogleGenAI({ apiKey: "AQ.Ab8RN6JrwYAF-D0jGj21cexuz9zBdXqRhWOrVT3JWZIGmsMB2w" });

async function traduireAutomatiquement(texteInterlocuteur) {
    console.log("\n🎙️ [Audio Détecté - Fin de phrase automatique]");
    console.log("🗣️ L'utilisateur a dit : " + texteInterlocuteur);

    try {
        // Modèle Gemini 2.5 Flash pour une vitesse maximale sans clic
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Agis en tant qu'interprète vocal instantané pour smartphone. Traduis immédiatement la phrase suivante en anglais de manière fluide, naturelle et parlée, sans fioritures : "${texteInterlocuteur}"`,
        });

        console.log("\n🤖 [Traduction Instantanée Gemini 2.5 Flash] :");
        console.log("👉 " + response.text.trim());
        console.log("--------------------------------------------------\n");
        
    } catch (error) {
        console.error("❌ Erreur lors de la communication avec Gemini :", error);
    }
}

// SIMULATION CONCRÈTE DE TON SCÉNARIO :
// Tu lances la discussion, tu parles, et dès que tu t'arrêtes, l'IA traduit directement :
traduireAutomatiquement("Excusez-moi, monsieur, est-ce que vous pouvez me dire où se trouve une boutique de vente de vêtements dans le coin ?");