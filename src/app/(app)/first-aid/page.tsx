'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { firstAidTopics } from '@/lib/data';
import { Search, ListChecks } from 'lucide-react';

export default function FirstAidPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTopics = firstAidTopics.filter((topic) =>
    topic.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    topic.content.some(step => step.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="mx-auto max-w-4xl">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">First Aid Resources</h1>
        <p className="mt-3 text-lg text-muted-foreground">Quick guides for common emergencies.</p>
      </div>

      <div className="relative mt-8 mb-12">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search for an emergency (e.g., stroke, choking)..."
          className="h-14 w-full pl-12 text-lg"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredTopics.length > 0 ? (
        <Accordion type="single" collapsible className="w-full space-y-4">
          {filteredTopics.map((topic) => (
            <AccordionItem key={topic.id} value={topic.id} className="rounded-lg border bg-card shadow-sm">
              <AccordionTrigger className="p-6 text-xl font-semibold hover:no-underline">
                {topic.title}
              </AccordionTrigger>
              <AccordionContent className="p-6 pt-0">
                <ul className="space-y-4">
                  {topic.content.map((step, index) => (
                    <li key={index} className="flex items-start gap-4">
                      <ListChecks className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                      <span className="text-base text-card-foreground/90">{step}</span>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      ) : (
        <div className="py-16 text-center text-muted-foreground">
            <p className="text-lg">No results found for "{searchTerm}".</p>
            <p>Try searching for a different term.</p>
        </div>
      )}
    </div>
  );
}
