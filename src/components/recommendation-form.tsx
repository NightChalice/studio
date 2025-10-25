'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { receiveFirearmRecommendations } from '@/ai/flows/receive-firearm-recommendations';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const recommendationSchema = z.object({
  intendedUsage: z.string().min(1, 'Tujuan penggunaan harus diisi.'),
  experienceLevel: z.string().min(1, 'Tingkat pengalaman harus diisi.'),
  budget: z.string().min(1, 'Anggaran harus diisi.'),
});

export function RecommendationForm() {
  const [recommendation, setRecommendation] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof recommendationSchema>>({
    resolver: zodResolver(recommendationSchema),
    defaultValues: {
      intendedUsage: '',
      experienceLevel: '',
      budget: '',
    },
  });

  async function onSubmit(values: z.infer<typeof recommendationSchema>) {
    setIsLoading(true);
    setRecommendation(null);

    try {
      const result = await receiveFirearmRecommendations(values);
      setRecommendation(result.recommendations);
    } catch (error) {
      console.error('Error getting recommendation:', error);
      toast({
        variant: 'destructive',
        title: 'Terjadi Kesalahan',
        description: 'Gagal mendapatkan rekomendasi. Silakan coba lagi.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Formulir Rekomendasi</CardTitle>
          <CardDescription>Isi detail di bawah ini untuk mendapatkan saran yang dipersonalisasi.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="intendedUsage"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tujuan Penggunaan</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isLoading}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih tujuan penggunaan..." />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="pertahanan diri">Pertahanan Diri</SelectItem>
                        <SelectItem value="olahraga menembak">Olahraga Menembak</SelectItem>
                        <SelectItem value="berburu">Berburu</SelectItem>
                        <SelectItem value="koleksi">Koleksi</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="experienceLevel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tingkat Pengalaman</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isLoading}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih tingkat pengalaman Anda..." />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="pemula">Pemula</SelectItem>
                        <SelectItem value="menengah">Menengah</SelectItem>
                        <SelectItem value="ahli">Ahli</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="budget"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Anggaran (Contoh: Rp 10.000.000)</FormLabel>
                    <FormControl>
                      <Input placeholder="Masukkan anggaran Anda..." {...field} disabled={isLoading} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Dapatkan Rekomendasi
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>Hasil Rekomendasi</CardTitle>
          <CardDescription>Saran dari AI akan muncul di sini.</CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          {isLoading && (
            <div className="flex h-full items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          )}
          {recommendation && (
            <div className="prose prose-sm max-w-none text-foreground dark:prose-invert">
              {recommendation.split('\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
              ))}
            </div>
          )}
          {!isLoading && !recommendation && (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <Sparkles className="h-12 w-12 text-muted-foreground" />
              <p className="mt-4 text-sm text-muted-foreground">
                Hasil rekomendasi Anda akan ditampilkan di sini setelah Anda mengisi formulir.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
