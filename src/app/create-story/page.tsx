'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { generateStoryAction } from '@/app/actions';
import { type GenerateStoryOutput } from '@/ai/flows/generate-story';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { LoaderCircle, WandSparkles, Image as ImageIcon, X } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Image from 'next/image';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';

const formSchema = z.object({
  prompt: z
    .string()
    .min(10, 'Please describe your story idea in at least 10 characters.'),
  language: z.string(),
  age: z.coerce.number().min(3, "Age must be at least 3.").max(12, "This app is for children up to age 12."),
  referenceImage: z.string().optional(),
  aspectRatio: z.enum(['16:9', '9:16']).default('16:9'),
});

export default function CreateStoryPage() {
  const [story, setStory] = useState<GenerateStoryOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: 'A brave knight who is friends with a shy dragon.',
      language: 'English',
      age: 6,
      aspectRatio: '16:9',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setStory(null);
    setAspectRatio(values.aspectRatio);

    const result = await generateStoryAction(values);

    if (result.success) {
      setStory(result.data);
    } else {
      setError(result.error);
    }

    setIsLoading(false);
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUri = reader.result as string;
        setImagePreview(dataUri);
        form.setValue('referenceImage', dataUri);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImagePreview(null);
    form.setValue('referenceImage', undefined);
    // Reset file input
    const input = document.getElementById('image-upload') as HTMLInputElement;
    if (input) {
      input.value = '';
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground tracking-tight">
          Create Your Own Story
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Have an idea for an adventure? Let our magical AI bring it to life!
        </p>
      </div>

      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Story Idea</CardTitle>
            <CardDescription>
              Describe the story you want to create. What is it about? Who are
              the characters?
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <FormField
                  control={form.control}
                  name="prompt"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Idea</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., A story about a robot who learns to paint sunsets."
                          className="min-h-[100px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormItem>
                  <FormLabel>Reference Image (Optional)</FormLabel>
                  <FormControl>
                    {imagePreview ? (
                      <div className="relative aspect-video w-full group">
                        <Image src={imagePreview} alt="Reference image preview" fill className="object-contain rounded-md border p-2" />
                        <Button
                          type="button"
                          variant="destructive"
                          size="icon"
                          className="absolute top-2 right-2 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={removeImage}
                        >
                          <X className="h-4 w-4" />
                          <span className="sr-only">Remove image</span>
                        </Button>
                      </div>
                    ) : (
                      <label
                        htmlFor="image-upload"
                        className="relative flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer hover:bg-accent"
                      >
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <ImageIcon className="w-8 h-8 mb-2 text-muted-foreground" />
                          <p className="mb-2 text-sm text-muted-foreground">
                            <span className="font-semibold">Click to upload</span> or drag and drop
                          </p>
                          <p className="text-xs text-muted-foreground">PNG, JPG, or WEBP</p>
                        </div>
                        <input id="image-upload" type="file" className="hidden" accept="image/png, image/jpeg, image/webp" onChange={handleImageChange} />
                      </label>
                    )}
                  </FormControl>
                  <FormMessage />
                </FormItem>

                <FormField
                  control={form.control}
                  name="aspectRatio"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>Image Aspect Ratio</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex space-x-4"
                        >
                          <FormItem className="flex items-center space-x-2 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="16:9" id="r1" />
                            </FormControl>
                            <FormLabel htmlFor="r1" className="font-normal">Horizontal (16:9)</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-2 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="9:16" id="r2" />
                            </FormControl>
                            <FormLabel htmlFor="r2" className="font-normal">Vertical (9:16)</FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />


                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Reader's Age</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="language"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Language</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a language" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="English">English</SelectItem>
                            <SelectItem value="Spanish">Spanish</SelectItem>
                            <SelectItem value="French">French</SelectItem>
                            <SelectItem value="German">German</SelectItem>
                            <SelectItem value="Hindi">Hindi</SelectItem>
                            <SelectItem value="Japanese">Japanese</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <LoaderCircle className="animate-spin" />
                  ) : (
                    <>
                      <WandSparkles className="mr-2 h-4 w-4" />
                      Write My Story
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {isLoading && (
          <div className="mt-8 flex flex-col items-center justify-center text-muted-foreground">
            <LoaderCircle className="w-12 h-12 animate-spin mb-4" />
            <p className="text-lg font-medium">
              Our storytellers are hard at work...
            </p>
          </div>
        )}

        {error && (
          <Alert variant="destructive" className="mt-8">
            <AlertTitle>Oh no! Something went wrong.</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {story && (
          <Card className="mt-8 animate-in fade-in duration-500">
            <CardHeader>
              <CardTitle className="font-headline tracking-wide text-3xl">
                {story.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className={cn("relative w-full overflow-hidden rounded-lg", {
                'aspect-video': aspectRatio === '16:9',
                'aspect-[9/16]': aspectRatio === '9:16',
              })}>
                <Image
                  src={`https://picsum.photos/seed/${story.title.replace(/\s/g, '-')}/${aspectRatio === '16:9' ? 800 : 450}/${aspectRatio === '16:9' ? 450 : 800}`}
                  alt={story.title}
                  data-ai-hint={story.imagePrompt}
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-lg leading-relaxed whitespace-pre-line">
                {story.story}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
