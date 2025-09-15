// src/components/contestant/WelcomeBanner.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type WelcomeBannerProps = {
    name: string;
}

const WelcomeBanner = ({ name }: WelcomeBannerProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-3xl">Welcome Back, {name}!</CardTitle>
        <CardDescription className="text-base">
          We're thrilled to have you. Here's a quick overview of your journey with us.
        </CardDescription>
      </CardHeader>
    </Card>
  );
};

export default WelcomeBanner;
