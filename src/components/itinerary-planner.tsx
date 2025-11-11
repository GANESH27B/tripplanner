
'use client';

import { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, Loader, Sparkles } from 'lucide-react';
import { generateTouristItinerary } from '@/ai/flows/tourist-itinerary-generation';
import { busData } from '@/lib/data';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Button } from './ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from './ui/card';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { useTranslation } from '@/lib/i18n.tsx';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export default function ItineraryPlanner() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useTranslation();
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [hasApiKey, setHasApiKey] = useState(true);

  useEffect(() => {
    // A simple check to see if the key likely exists.
    // In a real app, you might have a dedicated API endpoint for this.
    setHasApiKey(!!process.env.NEXT_PUBLIC_GEMINI_API_KEY_CHECK);
  }, []);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const busSchedules = JSON.stringify(busData, null, 2);
      const result = await generateTouristItinerary({
        destinations: input,
        busSchedules,
      });

      let formattedItinerary = `### ${result.summary}\n\n`;
      
      if (result.itinerary && result.itinerary.length > 0) {
        result.itinerary.forEach(step => {
            formattedItinerary += `**Step ${step.step}: ${step.action}**\n`;
            formattedItinerary += `${step.details}\n`;
            formattedItinerary += `*Duration: ${step.duration}*\n\n`;
        });
      }


      const assistantMessage: Message = {
        role: 'assistant',
        content: formattedItinerary,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error generating itinerary:', error);
      const errorMessage: Message = {
        role: 'assistant',
        content: t('itinerary_planner.error'),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };
  
   useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages]);


  return (
    <Card className="flex h-full flex-col border-0 shadow-none">
      <CardHeader className="p-4">
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />{' '}
          {t('itinerary_planner.title')}
        </CardTitle>
        <CardDescription>{t('itinerary_planner.description')}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col overflow-hidden p-4 pt-0">
        {!hasApiKey && (
            <Alert variant="destructive" className="mb-4">
                <AlertTitle>Missing API Key</AlertTitle>
                <AlertDescription>
                    The Gemini API key is not configured. Please add it to your <code>.env</code> file as <code>GEMINI_API_KEY</code> to use the AI Planner.
                </AlertDescription>
            </Alert>
        )}
        <ScrollArea className="flex-1 pr-4" ref={scrollAreaRef}>
          <div className="space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex items-start gap-3 ${
                  message.role === 'user' ? 'justify-end' : ''
                }`}
              >
                {message.role === 'assistant' && (
                  <Avatar className="h-8 w-8 border-2 border-primary/50">
                    <AvatarFallback className="bg-primary/20">
                      <Bot className="h-5 w-5 text-primary" />
                    </AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={`max-w-[85%] rounded-lg p-3 text-sm shadow-sm ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  }`}
                >
                  <div className="prose prose-sm max-w-full" dangerouslySetInnerHTML={{ __html: message.content.replace(/\n/g, '<br />') }} />
                </div>
                {message.role === 'user' && (
                  <Avatar className="h-8 w-8 border">
                    <AvatarFallback>
                      <User className="h-5 w-5" />
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-3">
                <Avatar className="h-8 w-8 border-2 border-primary/50">
                  <AvatarFallback className="bg-primary/20">
                    <Bot className="h-5 w-5 text-primary" />
                  </AvatarFallback>
                </Avatar>
                <div className="rounded-lg bg-muted p-3 shadow-sm">
                  <Loader className="h-5 w-5 animate-spin text-muted-foreground" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
        <form onSubmit={handleSendMessage} className="mt-4 flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t('itinerary_planner.placeholder')}
            disabled={isLoading || !hasApiKey}
          />
          <Button
            type="submit"
            disabled={isLoading || !hasApiKey}
            size="icon"
            className="shrink-0"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
