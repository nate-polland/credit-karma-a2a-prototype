**Composer context:** In Composer, add @ and attach the folder `AI_Externalization/ChatGPT_App/Prep_For_OpenAI_Onsite/prototype`, and add @ and attach the folder `AI_Externalization/ChatGPT_App/Prep_For_OpenAI_Onsite/references` (or @01-chat-loading-state.png and @02-chat-composer-credit-karma.png) so the reference images are in context. Then paste the rest of this file.

---

Please delete the contents of ChatLayout.tsx and start completely from scratch. Look VERY closely at @01-chat-loading-state.png and @02-chat-composer-credit-karma.png in the references/ folder. You are building a high-fidelity native iOS mobile prototype, not a generic desktop web chatbot.

CRITICAL LAYOUT & VISUAL FIXES:

Mobile Canvas: The main container must be constrained to mobile dimensions using Tailwind (e.g., max-w-md mx-auto h-screen bg-white relative overflow-hidden flex flex-col).

NO AVATARS: Absolutely do not include "GPT", "You", or "CK" avatars anywhere in the chat feed.

NO AI BUBBLES: The AI's text ("This increase might explain...") must sit directly on the white background with no surrounding box, border, or background color.

USER BUBBLES: The User's text ("Yes please do") must have a light gray, rounded bubble background, aligned to the right.

NATIVE HEADER: Build a minimal mobile header with a white background. It should have a hamburger menu icon on the left, "ChatGPT 5 >" in the center, and small edit/ellipsis icons on the right, exactly matching the reference.

REQUIRED INTERACTIVITY (React State):
I need this to be a clickable prototype. Implement React useState to manage the flow:

State 1 (Idle): Show the initial AI message sitting directly on the white background. Below it, render a button simulating the user clicking "Yes please do".

State 2 (Loading): When the user clicks, show their response bubble on the right. Below it, render the text "Pulling in your Credit Karma transactions" in a subtle gray font.

State 3 (Resolved): After a 1.5-second useEffect timeout, replace the loading text with the full <DoorDashSpendingWidget> as shown in image 02.

WIDGET STYLING:
Ensure the DoorDash widget uses bg-white rounded-2xl shadow-sm border border-gray-200. The chart bars must be solid #008600 and the trend text must be #FF818C.

Build the complete, interactive React codebase using primitive Tailwind CSS classes. Do not use pre-built chat libraries or conversational components.
