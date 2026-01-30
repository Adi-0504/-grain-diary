
import React, { useState, useEffect, useMemo } from 'react';
import { db } from '../db';
import { DayRecord } from '../types';
import { APP_COLORS } from '../constants';

interface ReviewPageProps {
  userId: string;
  t: (key: any) => string;
  onSelectDate: (date: string) => void;
}

const ReviewPage: React.FC<ReviewPageProps> = ({ userId, t, onSelectDate }) => {
  const [records, setRecords] = useState<DayRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const loadAll = async () => {
      const all = await db.getAllRecords(userId);
      setRecords(all.sort((a, b) => b.date.localeCompare(a.date)));
    };
    loadAll();
  }, [userId]);

  const filteredRecords = useMemo(() => {
    if (!searchTerm.trim()) return records;
    const term = searchTerm.toLowerCase();
    return records.filter(r => 
      r.note.toLowerCase().includes(term) || 
      r.date.includes(term) ||
      r.todos.some(todo => todo.text.toLowerCase().includes(term))
    );
  }, [records, searchTerm]);

  return (
    <div className="space-y-8">
      <div className="relative">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={t('search_placeholder')}
          className="w-full bg-white dark:bg-white/10 bg-opacity-40 rounded-2xl px-6 py-4 border-none focus:ring-1 transition-all dark:text-white"
        />
      </div>

      <div className="space-y-4">
        {filteredRecords.length > 0 ? (
          filteredRecords.map(record => (
            <div 
              key={record.date}
              onClick={() => onSelectDate(record.date)}
              className="p-6 bg-white dark:bg-white/5 bg-opacity-20 rounded-2xl hover:bg-opacity-50 transition-all cursor-pointer border border-transparent hover:border-gray-100 dark:hover:border-white/10"
            >
              <div className="flex justify-between items-baseline mb-3">
                <span className="text-[10px] opacity-40 dark:opacity-60 font-mono tracking-wider">{record.date}</span>
                <div className="flex gap-2">
                   {record.todos.length > 0 && (
                     <span className="text-[9px] uppercase tracking-tighter opacity-30 dark:opacity-50">
                        {record.todos.filter(t => t.completedAt).length}/{record.todos.length} Done
                     </span>
                   )}
                </div>
              </div>
              <p className="line-clamp-2 text-sm opacity-70 dark:opacity-80 leading-relaxed font-healing dark:text-white">
                {record.note || t('empty_entry_message')}
              </p>
            </div>
          ))
        ) : (
          <div className="py-20 text-center opacity-30 dark:opacity-50 italic text-sm">
            {t('no_results')}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewPage;
