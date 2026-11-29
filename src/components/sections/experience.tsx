import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import data from "@/lib/data.json";

export default function Experience(): React.JSX.Element {
  const { experience } = data;

  return (
    <section
      id="experience"
      className="px-6 md:px-12 py-16 md:py-24 bg-chart-2 border-y-4 border-border"
    >
      <Reveal>
        <h2 className="text-3xl md:text-4xl font-heading mb-8 md:mb-12">
          Experience
        </h2>
      </Reveal>
      <div className="space-y-6">
        {experience.map((exp) => (
          <Reveal key={`${exp.company}-${exp.role}`}>
            <Card>
              <CardHeader className="space-y-2">
                <CardTitle className="text-xl md:text-2xl leading-tight">
                  {exp.role}
                </CardTitle>
                <div className="text-base md:text-lg text-foreground">
                  {exp.company}
                  {exp.location ? ` · ${exp.location}` : ""} · {exp.duration}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 list-disc pl-5 marker:text-foreground">
                  {exp.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="text-base md:text-lg text-foreground leading-relaxed"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 md:gap-2">
                  {exp.technologies.map((tech) => (
                    <Badge key={tech} variant="chart3">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
