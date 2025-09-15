// src/components/admin/AddContestantForm.tsx
'use client';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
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
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { onboardContestant } from '@/ai/flows/onboard-contestant';
import { Loader2, Sparkles } from 'lucide-react';
import { contestants as initialContestants } from '@/lib/data';

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'Name must be at least 2 characters.',
  }),
  notes: z.string().min(10, {
    message: 'Notes must be at least 10 characters.',
  }),
  photo: z
    .any()
    .refine(files => files?.length === 1, 'Profile photo is required.')
    .refine(
      files => files?.[0]?.size <= 5_000_000,
      'Max file size is 5MB.'
    )
    .refine(
      files =>
        ['image/jpeg', 'image/png', 'image/webp'].includes(files?.[0]?.type),
      'Only .jpg, .png, and .webp formats are supported.'
    ),
});

export default function AddContestantForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      notes: '',
      photo: undefined,
    },
  });

  const toDataUri = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      const photoDataUri = await toDataUri(values.photo[0]);

      const result = await onboardContestant({
        name: values.name,
        notes: values.notes,
        photoDataUri: photoDataUri,
      });

      // In a real app, this would be saved to a database.
      // For now, we'll save to localStorage and update the static data.
      const existingContestants = JSON.parse(
        localStorage.getItem('contestants') || JSON.stringify(initialContestants)
      );
      
      const newContestant = {
        id: existingContestants.length + 1,
        name: values.name,
        slug: values.name.toLowerCase().replace(/\s+/g, '-'),
        profile: result.profile,
        profileImage: {
          src: result.optimizedPhotoDataUri,
          width: 500,
          height: 750,
          hint: `photo of ${values.name}`,
        },
        galleryImages: [], // Default empty gallery
      };

      const updatedContestants = [...existingContestants, newContestant];
      localStorage.setItem('contestants', JSON.stringify(updatedContestants));

      // Dispatch event to notify other components
      window.dispatchEvent(new CustomEvent('contestantsUpdated'));

      toast({
        title: 'Contestant Added!',
        description: `${values.name} has been successfully onboarded.`,
      });
      form.reset();
    } catch (error) {
      console.error('Failed to onboard contestant:', error);
      toast({
        title: 'Onboarding Failed',
        description:
          'There was an error processing the contestant. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="text-primary" />
          Add New Contestant
        </CardTitle>
        <CardDescription>
          Use AI to generate a bio and optimize a photo for a new contestant.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Jane Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Interview Notes</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Passionate about volunteering at the local animal shelter. Hopes to start her own non-profit..."
                      rows={5}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="photo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Profile Photo</FormLabel>
                  <FormControl>
                    <Input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={e => field.onChange(e.target.files)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Onboarding...
                </>
              ) : (
                'Onboard Contestant'
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
