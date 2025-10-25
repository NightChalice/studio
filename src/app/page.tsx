import { ChatInterface } from '@/components/chat-interface';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function Home() {
  return (
    <div className="flex h-full flex-col">
      <div className="mb-8">
        <h1 className="font-headline text-4xl font-bold tracking-tight">EnjiAi Assistant</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Asisten virtual cerdas Anda untuk semua pertanyaan tentang senjata api di Indonesia.
        </p>
      </div>
      <Card className="flex-1">
        <CardHeader>
            <CardTitle>Chat</CardTitle>
            <CardDescription>Mulai percakapan dengan mengetik pertanyaan Anda di bawah ini.</CardDescription>
        </CardHeader>
        <CardContent className="h-[calc(100%-78px)]">
            <ChatInterface />
        </CardContent>
      </Card>
    </div>
  );
}
