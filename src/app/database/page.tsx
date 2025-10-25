import Image from 'next/image';
import { firearms } from '@/lib/data';
import { placeholderImages as PlaceHolderImages } from '@/lib/placeholder-images.json';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function DatabasePage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-headline text-4xl font-bold tracking-tight">Database Senjata Api</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Ensiklopedia senjata api yang tersedia untuk warga sipil di Indonesia.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {firearms.map((firearm) => {
          const image = PlaceHolderImages.find(p => p.id === firearm.imageId);
          return (
            <Card key={firearm.id} className="flex flex-col">
              <CardHeader>
                <CardTitle className="font-headline">{firearm.name}</CardTitle>
                <CardDescription>{firearm.type}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                {image && (
                  <div className="relative mb-4 h-48 w-full overflow-hidden rounded-md">
                    <Image
                      src={image.imageUrl}
                      alt={firearm.name}
                      fill
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                )}
                <p className="text-sm text-muted-foreground">{firearm.description}</p>
              </CardContent>
              <CardFooter className="flex-wrap gap-2">
                <Badge variant="secondary">Kaliber: {firearm.caliber}</Badge>
                <Badge variant="secondary">Kapasitas: {firearm.capacity}</Badge>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
