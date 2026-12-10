# Aushadh Suraksha — Presentation Guide

## One-minute project explanation

“Aushadh Suraksha is a medicine-disposal guidance website. A user can search for a medicine by name and see its catalogue match, classification, and disposal guidance drawn from the project’s CDSCO reference data. If the medicine name is hard to read, the user can upload a photo of the medicine package. The server asks Google Gemini to extract only visible label text, then the application checks that text against its local medicine catalogue. The interface is available in English, Telugu, and Hindi. The aim is to make safe-disposal information easier to find while avoiding unsupported AI classification.”

## Technology stack to present

- **Frontend:** React 19 and TypeScript, built by Vite 8.
- **Styling:** Tailwind CSS 4, with Lucide React icons.
- **Backend:** Node.js and Express 4. Express serves the frontend build and the photo extraction API from one service.
- **AI integration:** Google's Gemini API through `@google/genai`, called only by the server for medicine-package label text extraction.
- **Medicine data:** Local TypeScript catalogue and annexure files in `src/data/`; this version has no database.
- **Hosting target:** Render Web Service, with a public URL for the Express app.

## How the main flow works

1. The user types a medicine name or chooses a medicine photo.
2. Typed names are matched locally against catalogue entries, brand names, and ingredients.
3. For a photo, the browser sends validated image data to the app's Express API. The server uses its private Gemini API key and requests visible label details only.
4. The app uses extracted terms to search its own catalogue. Gemini does not decide a disposal category or invent disposal instructions.
5. The result displays the available catalogue record and guidance in the selected language.

## Suggested live demo

1. Open the home page and explain typed search.
2. Search a medicine that exists in the bundled catalogue and point out its ingredients, dosage form, classification, and disposal instructions.
3. Change the language selector to Telugu or Hindi.
4. Show the photo option using a medicine package image with no personal information. Explain that label text extraction requires the server-side Gemini key.
5. Show the collection locator and clarify that it is a prototype whose locations/acceptance rules need local confirmation.
6. Open the Annexures, Official Guidance, and Home vs Hospital pages directly to show the dedicated routes.

## Be precise about the current scope

- **Implemented:** typed medicine search, bundled medicine/annexure data, disposal guidance, photo label text extraction using Gemini, local catalogue matching after extraction, English/Telugu/Hindi UI text, information pages, collection locator prototype.
- **Not implemented in this version:** document/PDF upload or document OCR, a database, account/login functionality, persistent user records, a live verified collection-centre data service, or AI-generated medicine classification.
- **Data persistence:** the medicine information is source-controlled data that ships with each release. It does not require database storage. Changing the catalogue requires changing project data and deploying an update.
- **Privacy:** uploaded medicine package images are sent by the backend to Google Gemini for extraction. The application itself does not persist uploads. Demo only with medicine packaging that contains no patient or personal details.

## Questions you may be asked

**Why use AI?**

AI is limited to reading visible medicine-package text from a photo. The final lookup and disposal classification use the project's local catalogue and reference data.

**Why is there no database?**

The current product is a read-only information prototype with a fixed catalogue bundled with the code. A database would be appropriate if the project later needs an admin workflow, frequently updated records, user accounts, or persistent user data.

**What happens if the medicine is not in the catalogue?**

The app avoids making an unsupported classification and provides cautious guidance for unknown or ambiguous names.

**How are secrets handled?**

The Gemini key is read from the server environment. It is not embedded in the browser bundle. `.env` is excluded from Git; production uses the hosting provider's secret environment settings.

**How is the app deployed?**

Render builds the Vite frontend with `npm ci && npm run build`, then runs the Express service with `npm start`. The service binds to the host-provided port and serves both the SPA and API.

## Closing statement

“The current version demonstrates a practical way to connect medicine search, reference-based disposal information, multilingual access, and AI-assisted label reading. The next step would be to validate the medicine data and collection-centre information with authoritative local partners before using it as a public service.”
