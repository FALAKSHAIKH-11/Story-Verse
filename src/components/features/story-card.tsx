import Link from "next/link";
import Image from "next/image";
import type { Story } from "@/lib/stories";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface StoryCardProps {
  story: Story;
}

export function StoryCard({ story }: StoryCardProps) {
  const coverImage = PlaceHolderImages.find(
    (img) => img.id === story.coverImageId
  );

  return (
    <Link href={`/story/${story.id}`} className="group block h-full">
      <Card className="h-full overflow-hidden transition-all duration-300 ease-in-out group-hover:shadow-xl group-hover:ring-2 group-hover:ring-primary/80 group-hover:-translate-y-2 group-hover:rotate-2 flex flex-col rounded-2xl">
        <CardHeader className="p-0">
          <div className="relative aspect-[16/9] w-full">
            {coverImage && (
              <Image
                src={coverImage.imageUrl}
                alt={coverImage.description}
                data-ai-hint={coverImage.imageHint}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            )}
          </div>
        </CardHeader>
        <CardContent className="p-4 flex flex-col flex-grow">
          <h3 className="text-xl font-bold text-foreground font-headline mb-2">{story.title}</h3>
          <p className="text-sm text-muted-foreground mb-4 flex-grow">{story.description}</p>
          <Badge variant="secondary" className="self-start">Age: {story.ageRange}</Badge>
        </CardContent>
      </Card>
    </Link>
  );
}
