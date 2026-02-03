import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { User, Briefcase, Quote, Target, Frown } from "lucide-react";

export interface Persona {
  name: string;
  age: number;
  gender: string;
  occupation: string;
  quote: string;
  bio: string;
  coreNeeds: string[];
  frustrations: string[];
  imageUrl: string;
}

interface PersonaCardProps {
  persona: Persona;
}

export function PersonaCard({ persona }: PersonaCardProps) {
  return (
    <Card className="w-full max-w-4xl overflow-hidden">
      <div className="flex flex-col md:flex-row">
        {/* Image Section */}
        <div className="w-full md:w-1/3 bg-gradient-to-br from-purple-100 to-indigo-100 p-8 flex flex-col items-center justify-center gap-4">
          <div className="relative">
            <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-white shadow-lg">
              <ImageWithFallback
                src={persona.imageUrl}
                alt={persona.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="text-center">
            <h2 className="text-2xl mb-1">{persona.name}</h2>
            <p className="text-sm text-muted-foreground">
              {persona.gender}, {persona.age}
            </p>
          </div>
        </div>

        {/* Content Section */}
        <div className="w-full md:w-2/3 p-6 md:p-8 space-y-6">
          {/* Occupation */}
          <div className="flex items-start gap-3">
            <Briefcase className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="text-sm mb-1">Occupation</h3>
              <p className="text-sm text-muted-foreground">{persona.occupation}</p>
            </div>
          </div>

          {/* Quote */}
          <div className="flex items-start gap-3">
            <Quote className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="text-sm mb-1">Defining Statement</h3>
              <p className="text-sm italic text-muted-foreground">"{persona.quote}"</p>
            </div>
          </div>

          {/* Bio */}
          <div className="flex items-start gap-3">
            <User className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="text-sm mb-1">Bio</h3>
              <p className="text-sm text-muted-foreground">{persona.bio}</p>
            </div>
          </div>

          {/* Core Needs */}
          <div className="flex items-start gap-3">
            <Target className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="text-sm mb-2">Core Needs</h3>
              <ul className="space-y-1">
                {persona.coreNeeds.map((need, index) => (
                  <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>{need}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Frustrations */}
          <div className="flex items-start gap-3">
            <Frown className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="text-sm mb-2">Frustrations</h3>
              <ul className="space-y-1">
                {persona.frustrations.map((frustration, index) => (
                  <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-red-600 mt-1">•</span>
                    <span>{frustration}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
