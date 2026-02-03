import { PersonaCard, Persona } from "./components/PersonaCard";
import { UserJourneyMap } from "./components/UserJourneyMap";

const mariaRossi: Persona = {
  name: "Maria Rossi",
  age: 34,
  gender: "Female",
  occupation: "Marketing Manager",
  quote: "I want to book a table quickly without calling or second-guessing my reservation.",
  bio: "Maria lives in a busy urban area and frequently dines out with friends and family. She prefers planning ahead and relies on restaurant websites to quickly reserve tables without unnecessary steps. Maria values clarity, speed, and reassurance that her reservation is confirmed.",
  coreNeeds: [
    "Reserve a table quickly online",
    "See available dates and times clearly",
    "Receive confirmation immediately",
    "Avoid calling the restaurant",
  ],
  frustrations: [
    "Confusing booking forms",
    "Too many required fields",
    "No confirmation after submitting",
    "Websites that don't work well on mobile",
  ],
  imageUrl: "https://images.unsplash.com/photo-1696960181436-1b6d9576354e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBwcm9mZXNzaW9uYWwlMjBjYXN1YWwlMjBtaWQtMzBzfGVufDF8fHx8MTc3MDA0ODYxNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

export default function App() {
  return (
    <div className="size-full overflow-auto bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="min-h-full p-4 md:p-8 space-y-8 flex flex-col items-center">
        {/* Persona Card */}
        <PersonaCard persona={mariaRossi} />

        {/* User Journey Map */}
        <UserJourneyMap
          personaName="Maria Rossi"
          personaImageUrl={mariaRossi.imageUrl}
          expectations={[
            "Book a table in under 2 minutes",
            "Choose date, time, and party size easily",
            "Get clear confirmation",
          ]}
          steps={[
            {
              number: 1,
              title: "Visit website",
              doing: "Browsing the Little Lemon homepage",
              thinking: "I hope booking is easy.",
              saying: "Where can I reserve a table?",
              feeling: "Curious",
              emotion: "curious",
              painPoint: "Booking option not immediately visible",
              opportunity: "Prominent \"Reserve a Table\" CTA",
            },
            {
              number: 2,
              title: "Select reservation details",
              doing: "Choosing date, time, and number of guests",
              thinking: "Are these times available?",
              saying: "This looks straightforward.",
              feeling: "Confident",
              emotion: "confident",
              painPoint: "Limited feedback when selecting options",
              opportunity: "Clear selection states and feedback",
            },
            {
              number: 3,
              title: "Enter personal details",
              doing: "Filling name and contact info",
              thinking: "This shouldn't take long.",
              saying: "Why do they need this?",
              feeling: "Slightly cautious",
              emotion: "cautious",
              painPoint: "Unclear why info is required",
              opportunity: "Helper text for form fields",
            },
            {
              number: 4,
              title: "Confirmation",
              doing: "Reviewing confirmation message",
              thinking: "Great, it's booked.",
              saying: "Perfect.",
              feeling: "Relieved and satisfied",
              emotion: "satisfied",
              opportunity: "Email confirmation + visual success state",
            },
          ]}
          actions={[
            "Improve visibility of booking CTA",
            "Reduce form friction",
            "Add confirmation feedback and micro-interactions",
          ]}
        />
      </div>
    </div>
  );
}
