import Image from 'next/image';
import { marketplaceListings } from '@/lib/data';
import { placeholderImages as PlaceHolderImages } from '@/lib/placeholder-images.json';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function MarketplacePage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-headline text-4xl font-bold tracking-tight">Marketplace</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Temukan peluang untuk membeli, menjual, atau menukar dengan pengguna lain.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {marketplaceListings.map((listing) => {
          const image = PlaceHolderImages.find(p => p.id === listing.imageId);
          return (
            <Card key={listing.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="font-headline">{listing.title}</CardTitle>
                  <Badge variant={listing.type === 'Dijual' ? 'default' : 'outline'}>
                    {listing.type}
                  </Badge>
                </div>
                <CardDescription>
                  {listing.price} &bull; {listing.location}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                {image && (
                  <div className="relative mb-4 h-48 w-full overflow-hidden rounded-md">
                    <Image
                      src={image.imageUrl}
                      alt={listing.title}
                      fill
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                )}
                <p className="text-sm text-muted-foreground">{listing.description}</p>
              </CardContent>
              <CardFooter className="flex justify-between">
                <div className="text-xs text-muted-foreground">
                  Penjual: <strong>{listing.seller}</strong>
                </div>
                <Button variant="outline">Hubungi</Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
