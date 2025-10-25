import { RecommendationForm } from '@/components/recommendation-form';

export default function RecommendationsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-headline text-4xl font-bold tracking-tight">Rekomendasi Berbasis AI</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Biarkan AI kami memandu Anda untuk menemukan senjata api yang tepat sesuai kebutuhan dan anggaran Anda.
        </p>
      </div>
      <RecommendationForm />
    </div>
  );
}
