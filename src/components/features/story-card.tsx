
import Link from "next/link";
import Image from "next/image";
import type { Story } from "@/lib/stories";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Card,
} from "@/components/ui/card";

interface StoryCardProps {
  story: Story;
}

export function StoryCard({ story }: StoryCardProps) {
  const coverImage = PlaceHolderImages.find(
    (img) => img.id === story.coverImageId
  );

  return (
    <Link href={`/story/${story.id}`} className="group block h-full">
        <Card className="overflow-hidden transition-all duration-300 ease-in-out group-hover:shadow-lg group-hover:-translate-y-1 bg-transparent border-none shadow-none rounded-2xl">
          <div className="relative aspect-video w-full">
            {coverImage && (
              <Image
                src={coverImage.imageUrl}
                alt={story.title}
                data-ai-hint={coverImage.imageHint}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105 rounded-2xl"
              />
            )}
          </div>
        </Card>
        <div className="mt-2 px-1">
          <h3 className="text-sm font-bold text-foreground truncate">{story.title}</h3>
        </div>
    </Link>
  );
}
