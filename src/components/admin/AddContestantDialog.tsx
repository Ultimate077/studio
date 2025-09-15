// src/components/admin/AddContestantDialog.tsx
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { PlusCircle, Loader2 } from 'lucide-react';
import { generateContestantBio } from '@/ai/flows/generate-contestant-bio';
import { optimizeContestantImage } from '@/ai/flows/optimize-contestant-image';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';

export default function AddContestantDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [name, setName] = useState('');
  const [notes, setNotes] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [biography, setBiography] = useState('');

  const { toast } = useToast();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const fileToDataUri = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleGenerateBio = async () => {
    if (!name || !notes || !imageFile) {
      toast({
        title: 'Missing Information',
        description: 'Please provide a name, notes, and an image before generating the bio.',
        variant: 'destructive',
      });
      return;
    }

    setIsProcessing(true);
    try {
      const imageUri = await fileToDataUri(imageFile);
      const result = await generateContestantBio({ name, unstructuredData: notes, imageUri });
      setBiography(result.biography);
      toast({
        title: 'Biography Generated!',
        description: 'The AI-powered biography is ready for review.',
      });
    } catch (error) {
      console.error('Error generating bio:', error);
      toast({
        title: 'Error',
        description: 'Failed to generate biography. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleAddContestant = async () => {
    if (!name || !biography || !imageFile) {
        toast({
            title: 'Missing Information',
            description: 'Please ensure name, biography, and image are all present.',
            variant: 'destructive',
        });
        return;
    }
    setIsProcessing(true);
    try {
        const photoDataUri = await fileToDataUri(imageFile);
        const { optimizedPhotoDataUri } = await optimizeContestantImage({ photoDataUri });
        
        // In a real app, you would save the new contestant to your database here.
        // For this demo, we'll just show a success message.
        console.log('New Contestant:', {
            name,
            biography,
            optimizedPhotoDataUri,
        });

        toast({
            title: 'Contestant Added!',
            description: `${name} has been successfully added.`,
        });
        
        // Reset form and close dialog
        setName('');
        setNotes('');
        setImageFile(null);
        setPreviewImage(null);
        setBiography('');
        setIsOpen(false);

    } catch (error) {
        console.error('Error adding contestant:', error);
        toast({
            title: 'Error',
            description: 'Failed to add new contestant. Please try again.',
            variant: 'destructive',
        });
    } finally {
        setIsProcessing(false);
    }
  };


  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Contestant
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add New Contestant</DialogTitle>
          <DialogDescription>
            Use AI to generate a professional biography and optimize the contestant's image.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Contestant Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Jane Doe"
                disabled={isProcessing}
              />
            </div>
            <div>
              <Label htmlFor="notes">Interview Notes / Raw Data</Label>
              <Textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Paste interview transcripts, bullet points, or any notes here..."
                className="min-h-[150px]"
                disabled={isProcessing}
              />
            </div>
             <div>
              <Label htmlFor="picture">Contestant Photo</Label>
              <Input id="picture" type="file" onChange={handleImageChange} accept="image/*" disabled={isProcessing} />
            </div>
          </div>
          <div className="space-y-4">
            {previewImage && (
                <div className="aspect-square relative w-full max-w-sm mx-auto rounded-md overflow-hidden border">
                    <Image src={previewImage} alt="Contestant preview" layout="fill" objectFit="cover" />
                </div>
            )}
            <Button onClick={handleGenerateBio} disabled={isProcessing || !name || !notes || !imageFile} className="w-full">
              {isProcessing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Generate Biography with AI
            </Button>
            <div>
              <Label htmlFor="biography">Generated Biography</Label>
              <Textarea
                id="biography"
                value={biography}
                onChange={(e) => setBiography(e.target.value)}
                placeholder="AI-generated biography will appear here. You can edit it before saving."
                className="min-h-[150px]"
                disabled={isProcessing}
              />
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)} disabled={isProcessing}>
            Cancel
          </Button>
          <Button onClick={handleAddContestant} disabled={isProcessing || !biography}>
             {isProcessing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Add Contestant
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}