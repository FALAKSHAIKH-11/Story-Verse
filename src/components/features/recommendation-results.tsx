import { type PersonalizedStoryRecommendationsOutput } from "@/ai/flows/personalized-story-recommendations";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { LoaderCircle, TriangleAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface RecommendationResultsProps {
  recommendations: PersonalizedStoryRecommendationsOutput | null;
  isLoading: boolean;
  error: string | null;
}

export function RecommendationResults({ recommendations, isLoading, error }: RecommendationResultsProps) {
  
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-muted-foreground rounded-lg border border-dashed">
        <LoaderCircle className="w-12 h-12 animate-spin mb-4" />
        <p className="text-lg font-medium">Finding the perfect stories...</p>
      </div>
    );
  }
  
  if (error) {
    return (
      <Alert variant="destructive" className="h-full">
        <TriangleAlert className="h-4 w-4" />
        <AlertTitle>Oh no! Something went wrong.</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }
  
  if (!recommendations) {
     return (
      <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-muted-foreground rounded-lg border-2 border-dashed bg-secondary/20">
        <p className="text-lg font-medium">Your magical story recommendations will appear here!</p>
        <p className="text-sm">Fill out the profile to get started.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
        <h2 className="text-2xl font-bold font-headline">Here's what we found!</h2>
      {recommendations.recommendations.map((rec, index) => (
        <Card key={index} className="bg-background/80 animate-in fade-in-50 slide-in-from-bottom-5 duration-500" style={{animationDelay: `${index * 100}ms`}}>
          <CardHeader>
            <div className="flex justify-between items-start">
                <CardTitle>{rec.title}</CardTitle>
                <Badge variant="outline" className="text-sm">
                    Match: {Math.round(rec.suitabilityScore * 100)}%
                </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{rec.pathDescription}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
