import { Card } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Lightbulb, AlertTriangle } from "lucide-react";

interface JourneyStep {
  number: number;
  title: string;
  doing: string;
  thinking: string;
  saying: string;
  feeling: string;
  emotion: "curious" | "confident" | "cautious" | "satisfied";
  painPoint?: string;
  opportunity: string;
}

interface UserJourneyMapProps {
  personaName: string;
  personaImageUrl: string;
  expectations: string[];
  steps: JourneyStep[];
  actions: string[];
}

const emotionColors = {
  curious: "bg-blue-100 text-blue-700",
  confident: "bg-green-100 text-green-700",
  cautious: "bg-yellow-100 text-yellow-700",
  satisfied: "bg-purple-100 text-purple-700",
};

export function UserJourneyMap({
  personaName,
  personaImageUrl,
  expectations,
  steps,
  actions,
}: UserJourneyMapProps) {
  return (
    <div className="w-full max-w-7xl space-y-6">
      {/* Header */}
      <Card className="p-6">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-purple-200 flex-shrink-0">
            <ImageWithFallback
              src={personaImageUrl}
              alt={personaName}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <h2 className="text-xl mb-2">User Journey Map: {personaName}</h2>
            <div>
              <h3 className="text-sm mb-2">Expectations</h3>
              <ul className="space-y-1">
                {expectations.map((expectation, index) => (
                  <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-purple-600">•</span>
                    <span>{expectation}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Card>

      {/* Journey Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {steps.map((step) => (
          <Card key={step.number} className="p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-block px-3 py-1 bg-purple-600 text-white rounded-full text-sm mb-2">
                  Step {step.number}
                </div>
                <h3 className="text-lg">{step.title}</h3>
              </div>
              <div
                className={`px-3 py-1 rounded-full text-xs ${
                  emotionColors[step.emotion]
                } whitespace-nowrap`}
              >
                {step.feeling}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-sm mb-1">
                  <strong>Doing:</strong>
                </p>
                <p className="text-sm text-muted-foreground">{step.doing}</p>
              </div>

              <div>
                <p className="text-sm mb-1">
                  <strong>Thinking:</strong>
                </p>
                <p className="text-sm text-muted-foreground italic">"{step.thinking}"</p>
              </div>

              <div>
                <p className="text-sm mb-1">
                  <strong>Saying:</strong>
                </p>
                <p className="text-sm text-muted-foreground italic">"{step.saying}"</p>
              </div>
            </div>

            {step.painPoint && (
              <div className="flex items-start gap-2 p-3 bg-red-50 rounded-lg border border-red-200">
                <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-red-900 mb-1">Pain Point</p>
                  <p className="text-sm text-red-700">{step.painPoint}</p>
                </div>
              </div>
            )}

            <div className="flex items-start gap-2 p-3 bg-green-50 rounded-lg border border-green-200">
              <Lightbulb className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-green-900 mb-1">Opportunity</p>
                <p className="text-sm text-green-700">{step.opportunity}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Actions to Take */}
      <Card className="p-6">
        <h3 className="text-lg mb-4">Actions to Take Next</h3>
        <ul className="space-y-2">
          {actions.map((action, index) => (
            <li key={index} className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-purple-600 text-white flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                {index + 1}
              </div>
              <p className="text-sm text-muted-foreground pt-0.5">{action}</p>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
