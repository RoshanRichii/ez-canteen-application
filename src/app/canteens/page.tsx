import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { AppHeader } from "@/components/AppHeader";

export default function CanteensPage() {
  return (
    <>
      <AppHeader />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline mb-2">
            Choose Your Canteen
          </h1>
          <p className="text-lg text-muted-foreground">
            Select a canteen to view its menu and place an order.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <CanteenCard
            name="North Canteen"
            description="Home of classic comfort food and quick bites."
            href="/canteen/north"
          />
          <CanteenCard
            name="South Canteen"
            description="Explore exotic flavors and healthy options."
            href="/canteen/south"
          />
        </div>
      </main>
    </>
  );
}

function CanteenCard({
  name,
  description,
  href,
}: {
  name: string;
  description: string;
  href: string;
}) {
  return (
    <Link href={href} className="group block">
      <Card className="overflow-hidden h-full transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2">
        <CardContent className="p-6">
           <h3 className="text-3xl font-bold font-headline text-card-foreground mb-4">
              {name}
            </h3>
          <p className="text-muted-foreground mb-4">{description}</p>
          <div className="flex items-center justify-end text-primary font-semibold">
            View Menu{" "}
            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
