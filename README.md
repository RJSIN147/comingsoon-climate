# Climate Trust Network - Coming Soon Page

This is a Next.js project for the Climate Trust Network "Coming Soon" landing page. It features:

- Responsive design using Tailwind CSS
- Email collection form integrated with Firebase Firestore
- "Check Demo" button

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Set up Firebase credentials in `.env.local` (already included for demo purposes).
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

- Update Firebase config in `.env.local` with your own credentials for production use.
- Edit `src/app/page.tsx` for UI changes.

## Project Structure

- `src/app/page.tsx`: Main landing page
- `src/app/firebaseClient.ts`: Firebase Firestore integration
- `src/app/firebaseConfig.ts`: Firebase config
- `.env.local`: Environment variables for Firebase

---

For questions or feedback, contact the Climate Trust Network team.
