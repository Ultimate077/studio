// src/components/admin/AddContestantForm.tsx
'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { UserPlus } from 'lucide-react';

export default function AddContestantForm() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <UserPlus className="text-primary" />
          Contestant Management
        </CardTitle>
        <CardDescription>
          Contestants now register through the main sign-up form. Use this dashboard to view all registered contestants.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
            To add a new contestant, please direct them to the public registration page and have them sign up with the 'Contestant' role. Their payment will be processed, and they will appear in the contestant list.
        </p>
      </CardContent>
    </Card>
  );
}
