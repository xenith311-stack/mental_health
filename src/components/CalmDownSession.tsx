import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ArrowLeft, Play, Pause, Square } from 'lucide-react';
import type { Screen } from '../App';

interface CalmDownSessionProps {
  navigateTo: (screen: Screen) => void;
}

export function CalmDownSession({ navigateTo }: CalmDownSessionProps) {
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [cycleCount, setCycleCount] = useState(0);

  const breathingCycle = {
    inhale: 4,
    hold: 4,
    exhale: 6
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft => timeLeft - 1);
      }, 1000);
    }
    
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  useEffect(() => {
    if (timeLeft === 0) {
      setIsActive(false);
    }
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    setIsActive(true);
  };

  const handlePause = () => {
    setIsActive(false);
  };

  const handleReset = () => {
    setIsActive(false);
    setTimeLeft(300);
    setCycleCount(0);
    setPhase('inhale');
  };

  const getPhaseInstruction = () => {
    switch (phase) {
      case 'inhale':
        return 'Breathe in slowly...';
      case 'hold':
        return 'Hold your breath...';
      case 'exhale':
        return 'Breathe out gently...';
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigateTo('home')}
            className="mr-4 hover:bg-primary/10"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <h1 className="text-xl">Calm-Down Session</h1>
        </div>

        {/* Main breathing interface */}
        <div className="text-center mb-8">
          <Card className="p-8 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            {/* Timer */}
            <div className="mb-8">
              <div className="text-4xl mb-2 text-primary">{formatTime(timeLeft)}</div>
              <p className="text-muted-foreground">5-minute guided breathing</p>
            </div>

            {/* Breathing animation circle */}
            <div className="mb-8 flex justify-center">
              <div 
                className={`w-32 h-32 rounded-full bg-primary/20 flex items-center justify-center transition-transform duration-1000 ${
                  isActive ? 'scale-110' : 'scale-100'
                }`}
              >
                <div 
                  className={`w-24 h-24 rounded-full bg-primary/30 transition-transform duration-2000 ${
                    isActive ? 'scale-90' : 'scale-100'
                  }`}
                />
              </div>
            </div>

            {/* Phase instruction */}
            <div className="mb-8">
              <p className="text-lg mb-2">{getPhaseInstruction()}</p>
              <p className="text-sm text-muted-foreground">
                {isActive ? `Breathing cycle ${cycleCount + 1}` : 'Ready to begin'}
              </p>
            </div>

            {/* Controls */}
            <div className="flex justify-center space-x-4">
              {!isActive ? (
                <Button 
                  onClick={handleStart}
                  className="bg-primary hover:bg-primary/90"
                  size="lg"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Start
                </Button>
              ) : (
                <Button 
                  onClick={handlePause}
                  variant="outline"
                  className="border-primary/30"
                  size="lg"
                >
                  <Pause className="w-5 h-5 mr-2" />
                  Pause
                </Button>
              )}
              
              <Button 
                onClick={handleReset}
                variant="ghost"
                className="hover:bg-primary/10"
                size="lg"
              >
                <Square className="w-5 h-5 mr-2" />
                Reset
              </Button>
            </div>
          </Card>
        </div>

        {/* Instructions */}
        <Card className="p-6 bg-card border-primary/20">
          <h3 className="font-medium mb-4">Breathing Instructions</h3>
          <div className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full" />
              <span>Find a comfortable position and relax your shoulders</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full" />
              <span>Breathe in slowly through your nose for 4 seconds</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full" />
              <span>Hold your breath gently for 4 seconds</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full" />
              <span>Exhale slowly through your mouth for 6 seconds</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}