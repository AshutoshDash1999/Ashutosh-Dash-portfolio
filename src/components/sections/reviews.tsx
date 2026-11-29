"use client";

import { IconBrandLinkedin } from "@tabler/icons-react";
import Link from "next/link";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Reveal } from "@/components/ui/reveal";
import { useTrackEvent } from "@/hooks/useTrackEvent";
import data from "@/lib/data.json";
import { Button } from "../ui/button";
import { ScrollArea } from "../ui/scroll-area";

export default function Reviews() {
  const { reviews } = data;
  const [selectedReview, setSelectedReview] = useState<number | null>(null);
  const { trackEvent } = useTrackEvent();

  const handleReviewCardClick = (index: number, clientName: string) => {
    setSelectedReview(index);
    trackEvent("review_card_click", { client_name: clientName });
  };

  const handleLinkedInClick = (
    e: React.MouseEvent,
    clientName: string,
    url: string,
  ) => {
    e.stopPropagation();
    trackEvent("review_linkedin_click", { client_name: clientName, url });
  };

  const handleDialogLinkedInClick = (clientName: string, url: string) => {
    trackEvent("review_linkedin_click", { client_name: clientName, url });
  };

  return (
    <section id="reviews" className="px-6 md:px-12 py-16 md:py-24">
      <Reveal>
        <h2 className="text-3xl md:text-4xl font-heading mb-8 md:mb-12">
          Reviews
        </h2>
      </Reveal>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((review, index) => (
          <Reveal key={review.clientName} delay={(index % 3) * 0.1}>
            <Card
              className="h-full bg-secondary-background cursor-pointer transition-[translate,box-shadow] hover:translate-x-boxShadowX hover:translate-y-boxShadowY hover:shadow-none focus-visible:translate-x-boxShadowX focus-visible:translate-y-boxShadowY focus-visible:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              onClick={() => handleReviewCardClick(index, review.clientName)}
              role="button"
              tabIndex={0}
              aria-label={`View full review from ${review.clientName}`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleReviewCardClick(index, review.clientName);
                }
              }}
            >
              <CardHeader>
                <div className="flex items-center gap-3 md:gap-2 justify-between">
                  <div className="min-w-0 flex-1">
                    <CardTitle className="text-lg md:text-xl">
                      {review.clientName}
                    </CardTitle>
                    <div className="text-base md:text-sm text-foreground">
                      {review.role}
                    </div>
                  </div>
                  <Link
                    href={review?.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${review.clientName}'s LinkedIn profile`}
                    onClick={(e) =>
                      handleLinkedInClick(e, review.clientName, review.linkedin)
                    }
                  >
                    <Button
                      size="icon"
                      className="cursor-pointer size-12 md:size-10 shrink-0"
                      aria-label={`LinkedIn profile of ${review.clientName}`}
                    >
                      <IconBrandLinkedin className="size-5 md:size-4" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>

              <CardContent>
                <p className="text-base md:text-base text-foreground italic line-clamp-4 leading-relaxed">
                  "{review.review}"
                </p>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>

      <Dialog
        open={selectedReview !== null}
        onOpenChange={(open) => !open && setSelectedReview(null)}
      >
        {selectedReview !== null && (
          <DialogContent className="max-h-[calc(100vh-20rem)]">
            <DialogHeader>
              <div className="flex gap-4">
                <div className="">
                  <DialogTitle className="text-lg md:text-xl text-left">
                    {reviews[selectedReview].clientName}
                  </DialogTitle>
                  <DialogDescription className="text-base md:text-sm text-left">
                    {reviews[selectedReview].role}
                  </DialogDescription>
                </div>
                <Link
                  href={reviews[selectedReview].linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${reviews[selectedReview].clientName}'s LinkedIn profile`}
                  onClick={() =>
                    handleDialogLinkedInClick(
                      reviews[selectedReview].clientName,
                      reviews[selectedReview].linkedin,
                    )
                  }
                >
                  <Button
                    size="icon"
                    className="cursor-pointer size-12 md:size-10 shrink-0"
                    aria-label={`LinkedIn profile of ${reviews[selectedReview].clientName}`}
                  >
                    <IconBrandLinkedin className="size-5 md:size-4" />
                  </Button>
                </Link>
              </div>
            </DialogHeader>

            <ScrollArea className="h-[200px] text-base md:text-base text-foreground italic leading-relaxed">
              "{reviews[selectedReview].review}"
            </ScrollArea>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
