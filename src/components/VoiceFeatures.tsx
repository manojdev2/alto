import React from 'react';
import { Volume2, Mic, Brain, Zap, MessageCircle, Globe } from 'lucide-react';

const VoiceFeatures: React.FC = () => {
  const voiceFeatures = [
    {
      icon: <Volume2 className="w-6 h-6" />,
      title: "Natural Voice Synthesis",
      description: "ElevenLabs-powered human-like speech that drivers can easily understand and trust",
      highlight: "99.9% clarity"
    },
    {
      icon: <Mic className="w-6 h-6" />,
      title: "Real-time Speech Recognition",
      description: "Advanced voice processing that understands driver responses in noisy environments",
      highlight: "Multi-accent support"
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: "Contextual Understanding",
      description: "AI that remembers conversation context and provides relevant, intelligent responses",
      highlight: "Smart memory"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Instant Response",
      description: "Sub-second voice processing for seamless, real-time conversation flow",
      highlight: "<500ms latency"
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "Conversational Flow",
      description: "Natural dialogue patterns that feel like talking to a human dispatcher",
      highlight: "Human-like"
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Multi-language Support",
      description: "Communicate in local languages and dialects for better driver experience",
      highlight: "15+ languages"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-orange-100 text-orange-800 text-sm font-medium mb-6">
            <Volume2 className="w-4 h-4 mr-2" />
            ElevenLabs Voice Technology
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Advanced Voice Intelligence
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Powered by cutting-edge voice synthesis and recognition technology for seamless human-AI interaction
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {voiceFeatures.map((feature, index) => (
            <div 
              key={index}
              className="group bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-blue-100 rounded-lg flex items-center justify-center text-orange-600 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <span className="bg-orange-100 text-orange-800 text-xs font-semibold px-2 py-1 rounded-full">
                  {feature.highlight}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-orange-500 to-blue-600 rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Experience the Voice Revolution</h3>
          <p className="text-lg mb-6 opacity-90">
            Alto.ai uses the most advanced voice technology available to create natural, 
            efficient conversations that transform how logistics operations work.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-orange-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Try Voice Demo
            </button>
            <button className="border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VoiceFeatures;