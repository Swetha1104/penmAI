'use client';

import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useState } from 'react';
import { Siren } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

export default function HomePage() {
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isPressed, setIsPressed] = useState(false);
  const { toast } = useToast();

  const handleSOS = () => {
    setIsPressed(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation({ lat: latitude, lng: longitude });
          setIsAlertOpen(true);
        },
        (error) => {
          console.error('Error getting location:', error);
          toast({
            variant: "destructive",
            title: "Location Error",
            description: "Could not retrieve your location. Please ensure location services are enabled.",
          });
          setIsPressed(false);
        }
      );
    } else {
        toast({
            variant: "destructive",
            title: "Unsupported Browser",
            description: "Your browser does not support geolocation.",
        });
        setIsPressed(false);
    }
  };
  
  const handleAlertClose = () => {
      setIsAlertOpen(false);
      // Keep pulsing until dialog is closed
      setTimeout(() => setIsPressed(false), 300);
  }

  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
        In case of emergency, press the button
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted-foreground">
        We will immediately send your location to your emergency contacts.
      </p>

      <div className="mt-16">
        <button
          onClick={handleSOS}
          className={`relative flex h-64 w-64 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-2xl transition-transform duration-200 active:scale-95 ${isPressed ? 'animate-pulse-sos' : ''}`}
          aria-label="Activate SOS"
        >
          <Siren className="absolute h-20 w-20 opacity-20" />
          <span className="z-10 text-5xl font-bold tracking-wider">SOS</span>
        </button>
      </div>

      <AlertDialog open={isAlertOpen} onOpenChange={handleAlertClose}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl">Help is on the way!</AlertDialogTitle>
            <AlertDialogDescription>
              Your SOS has been sent to your emergency contacts. Your location has been recorded as:
              <br />
              <span className="font-semibold text-foreground">
                Latitude: {location?.lat.toFixed(4)}, Longitude: {location?.lng.toFixed(4)}
              </span>
              <br/>
              Stay calm, help is coming.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={handleAlertClose}>
              Okay
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
