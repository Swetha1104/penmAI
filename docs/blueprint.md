# **App Name**: HelpMate

## Core Features:

- Welcome & Onboarding: The app will feature a Welcome Page with distinct 'Login' and 'Sign Up' buttons.
- User Authentication: Utilize Firebase Authentication for secure user sign-up and login via Email/Password, with optional Phone OTP support.
- Emergency SOS System: A prominent SOS Button on the main screen transmits the user's location to pre-registered contacts upon activation.
- First Aid Resources: A dedicated section offering a searchable list of tips for common elderly emergencies.
- Alerts & History: Store all SOS alerts in a Firestore collection to create a searchable history. Relatives and hospitals will receive push notifications via Firebase Cloud Messaging (FCM) as soon as an alert is triggered.

## Style Guidelines:

- Primary color: Deep, calming blue (#3F51B5) to instill trust and reliability.
- Background color: Very light blue (#E8EAF6), almost white, to ensure readability and reduce eye strain.
- Accent color: A soft orange (#FFAB40) for the SOS button to immediately draw attention, ensuring visibility in emergencies.
- Font: 'PT Sans' (sans-serif) for a modern, yet accessible and readable typeface for both headings and body text.
- Use simple, easily recognizable icons, especially for emergency actions and first aid tips. Ensure high contrast for better visibility.
- The layout will feature large, tappable buttons for users with dexterity issues. A clear visual hierarchy ensures that primary functions are easily accessible.
- Subtle animations confirm actions without distracting users; e.g., a gentle pulse effect on the SOS button when activated.