// src/components/contestant/UpcomingEvents.tsx
import { schedule } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

const UpcomingEvents = () => {
  const upcoming = schedule.slice(0,3);

  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>Upcoming Events</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-72">
            <div className="space-y-4">
            {upcoming.map((item, index) => (
                <div key={item.event}>
                    <div className="flex items-baseline justify-between">
                        <h3 className="font-semibold">{item.event}</h3>
                        <p className="text-sm text-muted-foreground">{item.time}</p>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                    {index < upcoming.length - 1 && <Separator className="my-4" />}
                </div>
            ))}
            </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default UpcomingEvents;
