import Link from "next/link";
import Image from "next/image";
import type { Story } from "@/lib/stories";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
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
    <Link href={`/story/${story.id}`} className="group block">
      <Card className="h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/50 hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="relative h-48 w-full">
            {coverImage && (
              <Image
                src={coverImage.imageUrl}
                alt={coverImage.description}
                data-ai-hint={coverImage.imageHint}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <CardTitle className="absolute bottom-0 p-4 text-card-foreground">
                <h3 className="text-xl font-bold text-white font-headline">{story.title}</h3>
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <p className="text-sm text-muted-foreground mb-4 h-10">{story.description}</p>
          <Badge variant="secondary">Age: {story.ageRange}</Badge>
        </CardContent>
      </Card>
    </Link>
  );
}
