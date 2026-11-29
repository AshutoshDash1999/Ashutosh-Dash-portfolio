"use client";

import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandX,
  IconMail,
} from "@tabler/icons-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { useTrackEvent } from "@/hooks/useTrackEvent";
import data from "@/lib/data.json";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  github: IconBrandGithub,
  linkedin: IconBrandLinkedin,
  twitter: IconBrandX,
  mail: IconMail,
};

export default function SocialLinks() {
  const { socialLinks } = data;
  const { trackEvent } = useTrackEvent();

  const handleSocialLinkClick = (platform: string, url: string) => {
    trackEvent("social_link_click", { platform: platform.toLowerCase(), url });
  };

  return (
    <section
      id="contact"
      className="bg-chart-3 border-y-4 border-border px-6 md:px-12 py-16 md:py-24 "
    >
      <Reveal className="max-w-4xl mx-auto">
        <Card className="bg-secondary-background">
          <CardHeader className="text-center">
            <CardTitle className="text-xl md:text-3xl leading-tight">
              {data.freelance.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <p className="text-base md:text-lg text-foreground leading-relaxed">
              {data.freelance.description}
            </p>
            <div className="flex flex-col md:flex-row justify-center gap-3 md:gap-4">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.icon.toLowerCase()] || IconMail;
                return (
                  <div key={link.platform}>
                    <Button
                      variant="default"
                      size="xl"
                      asChild
                      className="w-full md:w-44 h-14 md:h-12"
                    >
                      <Link
                        href={link.url}
                        target={
                          link.url.startsWith("mailto:") ? undefined : "_blank"
                        }
                        rel={
                          link.url.startsWith("mailto:")
                            ? undefined
                            : "noopener noreferrer"
                        }
                        aria-label={`Contact via ${link.platform}${link.url.startsWith("mailto:") ? "" : " (opens in new tab)"}`}
                        onClick={() =>
                          handleSocialLinkClick(link.platform, link.url)
                        }
                      >
                        <Icon className="size-6 md:size-5" aria-hidden="true" />
                        <span className="text-base md:text-sm">
                          {link.platform}
                        </span>
                      </Link>
                    </Button>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </Reveal>
    </section>
  );
}
