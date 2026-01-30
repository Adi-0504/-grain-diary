
import React, { useRef, useEffect, useState, useCallback } from 'react';
import { DayRecord, Todo } from '../types';
import { APP_COLORS } from '../constants';

interface TodayPageProps {
  date: string;
  setDate: (date: string) => void;
  record: DayRecord;
  onSave: (record: DayRecord) => void;
  t: (key: any) => string;
  showQuote: boolean;
  quote: string;
}

const TodayPage: React.FC<TodayPageProps> = ({ date, setDate, record, onSave, t, showQuote, quote }) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [todoInput, setTodoInput] = useState('');
  const [localNote, setLocalNote] = useState(record.note);
  const saveTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    setLocalNote(record.note);
  }, [record.date, record.note]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [localNote]);

  const debouncedSave = useCallback((note: string) => {
    if (saveTimeoutRef.current) window.clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = window.setTimeout(() => {
      onSave({ ...record, note });
    }, 1000);
  }, [record, onSave]);

  const handleNoteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setLocalNote(val);
    debouncedSave(val);
  };

  const changeDate = (offset: number) => {
    const d = new Date(date);
    d.setDate(d.getDate() + offset);
    setDate(d.toISOString().split('T')[0]);
  };

  const addTodo = () => {
    if (!todoInput.trim()) return;
    const newTodo: Todo = {
      id: Date.now().toString(),
      text: todoInput.trim(),
      completedAt: null
    };
    onSave({ ...record, todos: [...record.todos, newTodo] });
    setTodoInput('');
  };

  const toggleTodo = (id: string) => {
    const newTodos = record.todos.map(todo => {
      if (todo.id === id) {
        return { ...todo, completedAt: todo.completedAt ? null : new Date().toISOString() };
      }
      return todo;
    });
    onSave({ ...record, todos: newTodos });
  };

  const deleteTodo = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onSave({ ...record, todos: record.todos.filter(t => t.id !== id) });
  };

  const handleNoWrite = () => {
    const msg = t('empty_entry_message');
    setLocalNote(msg);
    onSave({ ...record, note: msg });
  };

  const displayDate = () => {
    const d = new Date(date);
    const options: Intl.DateTimeFormatOptions = { month: 'long', day: 'numeric', weekday: 'long' };
    return d.toLocaleDateString(undefined, options);
  };

  return (
    <div className="space-y-12">
      <div className="flex items-center justify-between mb-2">
        <button onClick={() => changeDate(-1)} className="p-2 hover:opacity-50 transition-opacity">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={APP_COLORS.brown} strokeWidth="1.5">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <div className="text-center">
          <div className="text-[10px] tracking-[0.3em] opacity-30 dark:opacity-50 uppercase mb-1 font-mono">{date}</div>
          <div className="text-lg font-title" style={{ color: APP_COLORS.brown }}>{displayDate()}</div>
        </div>
        <button onClick={() => changeDate(1)} className="p-2 hover:opacity-50 transition-opacity">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={APP_COLORS.brown} strokeWidth="1.5">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      {showQuote && (
        <div className="py-6 px-4 border-l-2 italic opacity-60 dark:opacity-80 text-sm leading-relaxed" style={{ borderColor: APP_COLORS.brown }}>
          {quote}
        </div>
      )}

      <section className="space-y-4">
        <textarea
          ref={textareaRef}
          value={localNote}
          onChange={handleNoteChange}
          placeholder={t('note_placeholder')}
          className="w-full bg-transparent border-none resize-none focus:ring-0 placeholder-gray-300 dark:placeholder-white/20 p-0 leading-relaxed min-h-[160px] dark:text-white"
          style={{ letterSpacing: '0.04em' }}
        />
        
        {localNote === '' && (
          <button 
            onClick={handleNoWrite}
            className="text-xs opacity-30 dark:opacity-50 hover:opacity-60 underline transition-opacity"
          >
            {t('nothing_to_write')}
          </button>
        )}
      </section>

      <section className="space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="text-[11px] font-title opacity-30 dark:opacity-50 uppercase tracking-[0.2em]">{t('today')} 想做的事</h3>
          <span className="text-[10px] opacity-20 dark:opacity-40">{record.todos.filter(t => t.completedAt).length} / {record.todos.length}</span>
        </div>
        
        <div className="space-y-4">
          {record.todos.map(todo => (
            <div 
              key={todo.id} 
              className={`group flex items-center gap-4 transition-all duration-500 ${todo.completedAt ? 'opacity-30' : 'opacity-80'}`}
              onClick={() => toggleTodo(todo.id)}
            >
              <div className={`w-5 h-5 rounded-full border flex items-center justify-center cursor-pointer transition-all`}
                style={{ borderColor: APP_COLORS.brown, backgroundColor: todo.completedAt ? APP_COLORS.brown : 'transparent' }}
              >
                {todo.completedAt && (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                )}
              </div>
              <span className={`flex-1 cursor-pointer text-sm ${todo.completedAt ? 'line-through' : ''} dark:text-white`}>
                {todo.text}
              </span>
              <button onClick={(e) => deleteTodo(todo.id, e)} className="opacity-0 group-hover:opacity-40 hover:opacity-100 transition-opacity p-1 dark:text-white">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}

          {record.todos.length < 10 && (
            <div className="flex items-center gap-4">
              <div className="w-5 h-5 opacity-10 dark:opacity-30 border border-current rounded-full" />
              <input
                type="text"
                value={todoInput}
                onChange={(e) => setTodoInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addTodo()}
                placeholder={t('todo_placeholder')}
                className="flex-1 bg-transparent border-none focus:ring-0 placeholder-gray-300 dark:placeholder-white/20 p-0 text-sm dark:text-white"
              />
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default TodayPage;
