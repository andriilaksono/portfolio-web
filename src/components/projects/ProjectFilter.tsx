import { Search, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { cn } from '../../lib/utils';
import { ProjectCategory } from '../../types/portfolio';

interface ProjectFilterProps {
  categories: ProjectCategory[];
  selectedCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const categoryLabelsId: Record<ProjectCategory, string> = {
  All: 'Semua',
  'Artificial Intelligence': 'Artificial Intelligence',
  'Machine Learning': 'Machine Learning',
  'Natural Language Processing': 'NLP',
  'Computer Vision': 'Computer Vision',
  'Data Science': 'Data Science',
};

export function ProjectFilter({
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}: ProjectFilterProps) {
  const { lang, t } = useLanguage();

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      {/* Interactive category filter buttons */}
      <div
        role="tablist"
        aria-label={t('Filter projects by category', 'Filter proyek berdasarkan kategori')}
        className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-1.5 dark:border-slate-800 dark:bg-[#1E293B]"
      >
        {categories.map((category) => {
          const isSelected = selectedCategory === category;
          const label = lang === 'id' ? categoryLabelsId[category] : category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectCategory(category)}
              className={cn(
                'rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]',
                isSelected
                  ? 'bg-[#2563EB] text-white dark:bg-[#60A5FA] dark:text-[#0F172A]'
                  : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#111827] dark:text-[#94A3B8] dark:hover:bg-slate-800 dark:hover:text-[#F8FAFC]'
              )}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Project search input */}
      <div className="relative w-full lg:w-72 shrink-0">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B] dark:text-[#94A3B8]"
          aria-hidden="true"
        />
        <label htmlFor="project-search" className="sr-only">
          {t('Search projects by name or technology', 'Cari proyek berdasarkan nama atau teknologi')}
        </label>
        <input
          id="project-search"
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t('Search projects or stack...', 'Cari proyek atau teknologi...')}
          className="h-10 w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] pl-9 pr-9 text-sm text-[#111827] placeholder:text-[#64748B] focus:border-[#2563EB] focus:outline-none dark:border-slate-800 dark:bg-[#1E293B] dark:text-[#F8FAFC] dark:placeholder:text-[#94A3B8] dark:focus:border-[#60A5FA]"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label={t('Clear search query', 'Hapus pencarian')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#64748B] hover:text-[#111827] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
