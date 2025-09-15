// src/components/admin/ContestantList.tsx
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useEffect, useState } from "react";
import type { Contestant } from "@/lib/data";
import { contestants as initialContestants } from "@/lib/data";

export default function ContestantList() {
  const [contestants, setContestants] = useState<Contestant[]>(initialContestants);

  useEffect(() => {
    const updateContestants = () => {
      const storedContestants = localStorage.getItem('contestants');
      if (storedContestants) {
        setContestants(JSON.parse(storedContestants));
      }
    };

    updateContestants(); // Initial load

    // Listen for custom event
    window.addEventListener('contestantsUpdated', updateContestants);

    return () => {
      window.removeEventListener('contestantsUpdated', updateContestants);
    };
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Contestants</CardTitle>
        <CardDescription>A list of all registered contestants.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Image</TableHead>
              <TableHead>Name</TableHead>
              <TableHead className="hidden md:table-cell">ID</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {contestants.map((contestant) => (
              <TableRow key={contestant.id}>
                <TableCell>
                  <Avatar>
                    <AvatarImage src={contestant.profileImage.src} alt={contestant.name} />
                    <AvatarFallback>{contestant.name.substring(0, 2)}</AvatarFallback>
                  </Avatar>
                </TableCell>
                <TableCell className="font-medium">{contestant.name}</TableCell>
                <TableCell className="hidden md:table-cell">{contestant.id}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
