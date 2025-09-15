// src/components/contestant/ProfileStatus.tsx
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

const ProfileStatus = () => {
  const completion = 75;
  return (
    <Card className="lg:col-span-1">
      <CardHeader>
        <CardTitle>Profile Status</CardTitle>
        <CardDescription>Your public profile is almost ready.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Profile Completion</span>
            <span className="text-sm font-bold">{completion}%</span>
        </div>
        <Progress value={completion} aria-label={`${completion}% profile completion`} />
        <ul className="text-sm text-muted-foreground list-disc pl-5 space-y-1">
            <li>Headshot uploaded</li>
            <li>Biography submitted</li>
            <li className="text-destructive-foreground font-semibold">Talent information missing</li>
        </ul>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Complete Profile</Button>
      </CardFooter>
    </Card>
  );
};

export default ProfileStatus;
