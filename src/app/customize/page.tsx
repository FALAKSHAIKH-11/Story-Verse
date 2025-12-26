import { CharacterCustomizer } from "@/components/features/character-customizer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function CustomizePage() {
  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
       <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground tracking-tight">
          Create Your Hero
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Make the main character your own! Your hero will appear in the stories you read.
        </p>
      </div>

      <Card className="max-w-4xl mx-auto">
        <CardContent className="p-2 sm:p-6">
            <CharacterCustomizer />
        </CardContent>
      </Card>
    </div>
  );
}
