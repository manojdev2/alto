import React from 'react';
import {
  Mic, Navigation, Brain, RotateCw, Users, Cloud, ChevronRight, MessageSquare
} from 'lucide-react';
import VoiceDemo from './components/VoiceDemo';

function App() {
  return (
    <div className="min-h-screen font-sans bg-white text-gray-900">
      {/* Header */}
     <header className="absolute top-0 left-0 right-0 z-50 flex justify-between items-center px-6 py-4 bg-transparent">
  <div className="flex items-center gap-3">
    <img
      src="https://ik.imagekit.io/yme0wx3ee/image_UQcZWvuK6.png?updatedAt=1751524192422"
      alt="Alto.ai Logo"
      className="w-20 h-20 object-contain"
    />
 
  </div>
  <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition shadow-lg">
    🎧 Try Voice Demo
  </button>
</header>
      {/* Hero */}
      <section
        className="relative py-24 px-6 bg-cover bg-center text-center"
      >
        <div className="absolute inset-0 bg-white/20 backdrop-blur-sm z-0" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold leading-tight mb-6">
            The Voice-Powered <span className="text-orange-500">Dispatcher</span><br />
            Built for the Future of Delivery
          </h1>
          <p className="text-lg text-gray-700 mb-8">
            Alto.ai speaks directly to drivers, optimizing routes and tasks in real-time — no screens needed.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <button className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition">
              Experience Alto
            </button>
            <button className="border border-orange-500 text-orange-500 px-6 py-3 rounded-lg hover:bg-orange-50 transition">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
  <section className="py-20 px-6 bg-orange-50">
  <div className="max-w-6xl mx-auto text-center mb-12">
    <h2 className="text-3xl font-bold text-orange-600 mb-4">Why Voice-First Matters</h2>
    <p className="text-gray-700 text-lg">Hands-free intelligence. Human-like conversations. Safer deliveries.</p>
  </div>
  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
    {[
      { icon: <Mic className="w-10 h-10" />, title: 'Hands-Free Routing' },
      { icon: <Brain className="w-10 h-10" />, title: 'Context-Aware Voice' },
      { icon: <RotateCw className="w-10 h-10" />, title: 'Smart Reordering' },
      { icon: <Users className="w-10 h-10" />, title: 'Driver Sentiment AI' }
    ].map((item, idx) => (
      <div key={idx} className="bg-white p-6 rounded-xl shadow text-center border border-orange-100">
        <div className="text-orange-500 mb-4 mx-auto">{item.icon}</div>
        <h4 className="font-semibold text-lg">{item.title}</h4>
      </div>
    ))}
  </div>
</section>

      {/* Dispatcher Engine */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">AI Dispatcher Engine</h2>
          <p className="text-gray-600 text-lg">Think of Alto.ai as your autonomous, always-on delivery co-pilot.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: <Navigation className="w-6 h-6" />,
              title: "Dynamic Route Reordering",
              desc: "Reorders stops based on traffic, weather, and urgency."
            },
            {
              icon: <Brain className="w-6 h-6" />,
              title: "Smart Decision Autonomy",
              desc: "Alto reroutes or confirms with the driver when needed."
            },
            {
              icon: <Cloud className="w-6 h-6" />,
              title: "Live Risk Monitoring",
              desc: "Storms? Accidents? Alto adjusts routes instantly."
            }
          ].map((f, i) => (
            <div key={i} className="bg-orange-50 p-6 rounded-lg shadow-sm border border-orange-100">
              <div className="text-orange-600 mb-3">{f.icon}</div>
              <h3 className="font-semibold text-lg mb-1">{f.title}</h3>
              <p className="text-sm text-gray-700">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dashboard */}
      <section className="py-20 px-6 bg-orange-100">
        <div className="max-w-5xl mx-auto text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Real-Time Driver Dashboard</h2>
          <p className="text-lg text-gray-700">
            Voice updates. Performance metrics. Driver sentiment. All live.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 text-left">
          <ul className="space-y-4 text-sm text-gray-800">
            <li><strong>🎙️ Sentiment:</strong> Focused, Calm</li>
            <li><strong>🛠️ Stage:</strong> 2 of 5 Deliveries</li>
            <li><strong>🔋 Battery:</strong> 89%</li>
            <li><strong>📍 Current:</strong> Link Road, Mumbai</li>
          </ul>
          <div className="bg-white border border-orange-200 p-6 rounded-xl shadow-md">
            <p className="text-sm text-orange-600 mb-2">Conversation</p>
            <p><strong>Alto:</strong> “Next drop in 10 mins. Heavy rain ahead, rerouting.”</p>
            <p className="text-green-700 mt-2"><strong>Driver:</strong> “Thanks, proceed.”</p>
            <p className="text-sm text-orange-600 mt-3 inline-flex items-center cursor-pointer hover:underline">
              <ChevronRight className="w-4 h-4 mr-1" /> Notify customer
            </p>
          </div>
        </div>
      </section>

      {/* Use Cases + VoiceDemo */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 text-orange-600">Live Use Cases</h2>
          <div className="space-y-8">
            <div className="bg-orange-50 p-6 rounded-xl border border-orange-200">
              <MessageSquare className="text-orange-500 mb-2" />
              <p><strong>Missed Drop:</strong> “Ravi, customer is away. Should I retry at 5 PM or offer alt slot?”</p>
            </div>
            <div className="bg-orange-50 p-6 rounded-xl border border-orange-200">
              <Cloud className="text-orange-500 mb-2" />
              <p><strong>Weather Reroute:</strong> “Thunderstorm ahead. Switching to safer route via Eastern Bypass.”</p>
            </div>
          </div>
          <VoiceDemo className="max-w-5xl mx-auto mt-12" />
        </div>
      </section>

      {/* API CTA */}
      <section className="py-20 px-6 bg-orange-500 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Plug Alto.ai Into Your Stack</h2>
        <p className="text-lg mb-8">Use our simple API to add voice-first logistics intelligence to your fleet or platform.</p>
        <button className="bg-white text-orange-600 px-8 py-4 rounded-lg font-semibold hover:bg-orange-100 transition">
          🔌 Explore API
        </button>
      </section>

      {/* Footer */}
      {/* <footer className="text-center py-6 text-sm text-gray-600 bg-white border-t mt-8">
        &copy; 2025 Alto.ai — Voice-first AI Dispatcher. Made with ⚡ in India.
      </footer> */}
<footer className="relative flex items-center justify-center px-6 py-6 text-sm text-gray-600 bg-white border-t mt-8">
  <a
    href="https://krossark.com"
    target="_blank"
    rel="noopener noreferrer"
    className="absolute left-6 flex items-center h-full"
  >
    <img
      src="https://ik.imagekit.io/yme0wx3ee/Krossark_logo_hmavA9egy.svg"
      alt="Krossark Logo"
      className="w-32 h-14 object-contain"
    />
  </a>
  <div className="text-center w-full">
    &copy; 2025 Alto.ai — Voice-first AI Dispatcher. Powered by Krossark.
  </div>
</footer>




    </div>
  );
}

export default App;
