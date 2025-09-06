import React from 'react';
import { Volume2 } from 'lucide-react';

const VoiceDemo: React.FC = () => {
  return (
    <div className="rounded-2xl p-8 bg-white shadow-xl">
      <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
        Experience Alto.ai Voice Assistant
      </h3>
      <p className="text-gray-600 mb-6 text-center">
        Speak directly to the AI-powered dispatcher below.
      </p>

      <div className="w-full">
        <elevenlabs-convai agent-id="agent_01jz5vs5atfr3b8v8hdqr0dbss"></elevenlabs-convai>
       
      </div>

      <div className="mt-8 p-4 bg-blue-50 rounded-lg text-center">
        <div className="flex items-center justify-center text-blue-800 text-sm">
          <Volume2 className="w-4 h-4 mr-2" />
          <span className="font-medium">Powered by ElevenLabs Voice Synthesis</span>
        </div>
        <p className="text-blue-700 text-sm mt-1">
          Dynamic, intelligent, and natural-sounding voice logistics made easy.
        </p>
      </div>
    </div>
  );
};

export default VoiceDemo;