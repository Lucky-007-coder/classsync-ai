import React, { useState } from 'react';
import {
  Newspaper,
  Calendar,
  ExternalLink,
  PlusCircle,
  CheckCircle2,
  Filter,
  Sparkles,
  Tag
} from 'lucide-react';
import { EducationalNews } from '../types';

interface EduNewsFeedProps {
  news: EducationalNews[];
  onAddToSchedule: (newsId: string) => void;
}

export const EduNewsFeed: React.FC<EduNewsFeedProps> = ({
  news,
  onAddToSchedule
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Hackathon', 'College Notice', 'Tech Update', 'Exam Alert'];

  const filteredNews = news.filter(
    (n) => selectedCategory === 'All' || n.category === selectedCategory
  );

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-white font-heading">
              Latest Educational & Competition News Feed
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-semibold border border-cyan-500/30">
              Live Updates
            </span>
          </div>
          <p className="text-xs text-slate-300 mt-1">
            Stay updated with college circulars, national hackathons, scholarship deadlines, and tech updates. Auto-sync deadlines to your AI schedule in 1 click.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-xl p-1 text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of News Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNews.map((item) => (
          <div
            key={item.id}
            className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-4 bg-slate-900/80 hover:border-indigo-500/40 transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                    item.category === 'Hackathon'
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      : item.category === 'Exam Alert'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      : item.category === 'College Notice'
                      ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                      : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                  }`}
                >
                  {item.category}
                </span>

                <span className="text-[11px] text-slate-400 font-mono flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> {item.date}
                </span>
              </div>

              <h3 className="text-base font-bold text-white line-clamp-2 leading-snug">
                {item.title}
              </h3>

              <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                {item.summary}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
              <span className="text-[11px] text-slate-500 font-medium">Source: {item.source}</span>

              <button
                onClick={() => onAddToSchedule(item.id)}
                disabled={item.addedToSchedule}
                className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 text-xs transition-all ${
                  item.addedToSchedule
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/20'
                }`}
              >
                {item.addedToSchedule ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Added to Schedule</span>
                  </>
                ) : (
                  <>
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>Add to AI Schedule</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
