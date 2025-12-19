import { useState } from 'react';
import { MessageSquare, Zap, Globe, Clock, ChevronDown } from 'lucide-react';

interface Feature {
  id: number;
  icon: React.ElementType;
  title: string;
  summary: string;
  details: string[];
  color: string;
}

const features: Feature[] = [
  {
    id: 1,
    icon: MessageSquare,
    title: 'Conversational Intelligence',
    summary: 'Learns and adapts to user tone and intent, creating natural dialogue that feels genuinely human.',
    details: [
      'Natural language understanding that adapts to individual communication styles',
      'Real-time sentiment analysis to match user emotions and context',
      'Contextual memory that maintains conversation threads across sessions',
      'Multi-language support with cultural awareness and localization'
    ],
    color: 'cyan'
  },
  {
    id: 2,
    icon: Zap,
    title: 'Lead Generation',
    summary: 'Qualifies visitors and captures details effortlessly, turning conversations into actionable opportunities.',
    details: [
      'Automated lead qualification based on engagement patterns',
      'Seamless data collection without interrupting the conversation flow',
      'Real-time lead scoring to prioritize high-value prospects',
      'Direct integration with CRM systems for instant follow-up'
    ],
    color: 'blue'
  },
  {
    id: 3,
    icon: Globe,
    title: 'Custom Integration',
    summary: 'Connects seamlessly with your business tools, CRM, and workflows without disruption.',
    details: [
      'Pre-built connectors for Salesforce, HubSpot, Pipedrive, and more',
      'Custom webhook support for enterprise systems and legacy platforms',
      'API-first architecture for unlimited extensibility',
      'Zero-downtime deployment and instant scaling capabilities'
    ],
    color: 'cyan'
  },
  {
    id: 4,
    icon: Clock,
    title: '24/7 Presence',
    summary: 'Always online, always learning — providing consistent engagement regardless of time or timezone.',
    details: [
      'Round-the-clock availability without human intervention required',
      'Continuous learning from interactions to improve responses over time',
      'Global infrastructure ensuring sub-100ms response times',
      'Automatic fallback to human agents for complex conversations'
    ],
    color: 'blue'
  }
];

export default function FeaturesAccordion() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="w-full space-y-4">
      {features.map((feature) => {
        const Icon = feature.icon;
        const isExpanded = expandedId === feature.id;
        const borderColor = feature.color === 'cyan' ? 'border-cyan-500/30' : 'border-blue-500/30';
        const hoverBorder = feature.color === 'cyan' ? 'hover:border-cyan-500/60' : 'hover:border-blue-500/60';
        const accentColor = feature.color === 'cyan' ? 'text-cyan-400' : 'text-blue-400';

        return (
          <div
            key={feature.id}
            className={`group relative animate-fade-in-up transition-all duration-300 ${
              isExpanded ? 'lg:col-span-2' : ''
            }`}
            style={{ animationDelay: `${0.6 + feature.id * 0.1}s` }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <button
              onClick={() => toggleExpand(feature.id)}
              className={`w-full relative h-full bg-black/30 backdrop-blur-sm border ${borderColor} ${hoverBorder} rounded-2xl p-8 transition-all duration-300 text-left`}
            >
              <div className="flex items-start justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-14 h-14 bg-gradient-to-br from-${feature.color}-500/20 to-${feature.color === 'cyan' ? 'blue' : 'cyan'}-600/20 rounded-xl flex items-center justify-center border border-${feature.color}-500/20 group-hover:border-${feature.color}-500/40 transition-colors`}>
                      <Icon className={`w-7 h-7 ${accentColor}`} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-xl font-semibold text-white tracking-tight">
                      {feature.title}
                    </h3>
                  </div>

                  <p className="text-gray-400 leading-relaxed">
                    {feature.summary}
                  </p>

                  {isExpanded && (
                    <div className="mt-6 space-y-3 border-t border-white/10 pt-6">
                      <p className="text-sm text-gray-300 font-semibold">How it works:</p>
                      <ul className="space-y-2">
                        {feature.details.map((detail, index) => (
                          <li key={index} className="flex items-start gap-3 text-sm text-gray-400">
                            <span className={`w-1.5 h-1.5 rounded-full ${accentColor} flex-shrink-0 mt-2`} />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className={`flex-shrink-0 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
                  <ChevronDown className={`w-6 h-6 ${accentColor}`} strokeWidth={1.5} />
                </div>
              </div>
            </button>
          </div>
        );
      })}
    </div>
  );
}
