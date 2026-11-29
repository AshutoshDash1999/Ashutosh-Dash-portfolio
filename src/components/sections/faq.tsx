import {
  IconAsterisk,
  IconHeadphones,
  IconSettings,
  IconStar,
} from "@tabler/icons-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import data from "@/lib/data.json";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  asterisk: IconAsterisk,
  headphones: IconHeadphones,
  settings: IconSettings,
  star: IconStar,
};

export default function FAQ(): React.JSX.Element {
  const { faq } = data;

  return (
    <section
      id="faqs"
      className="px-6 md:px-12 py-16 md:py-24 bg-chart-4 border-y-4 border-border"
    >
      <Reveal>
        <h2 className="text-3xl md:text-4xl font-heading mb-8 md:mb-12 text-secondary-background">
          Frequently asked questions
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {faq.infoPanels.map((panel, index) => {
          const Icon = iconMap[panel.icon] || IconAsterisk;
          const isOdd = index === 1 || index === 2;
          return (
            <Reveal key={panel.title} delay={index * 0.1}>
              <Card
                className={`h-full ${
                  isOdd
                    ? "bg-chart-3 text-main-foreground"
                    : "bg-secondary-background"
                }`}
              >
                <CardHeader>
                  <div className="flex items-center gap-3 md:gap-3">
                    <Icon
                      className="size-12 md:size-16 shrink-0"
                      aria-hidden="true"
                    />
                    <CardTitle className="text-lg md:text-xl leading-tight">
                      {panel.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p
                    className={`text-base md:text-base leading-relaxed ${
                      isOdd ? "text-main-foreground" : "text-foreground"
                    }`}
                  >
                    {panel.content}
                  </p>
                </CardContent>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
