import { useMemo, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { projects } from '../../data/projects';
import { ProjectCategory } from '../../types/portfolio';
import { Container } from '../layout/Container';
import { ProjectCard } from '../projects/ProjectCard';
import { ProjectFilter } from '../projects/ProjectFilter';
import { SectionHeading } from '../ui/SectionHeading';

const categories: ProjectCategory[] = [
  'All',
  'Artificial Intelligence',
  'Machine Learning',
  'Natural Language Processing',
  'Computer Vision',
  'Data Science',
];

const featuredOrder = [
  'turbofan-rul',
  'multimodal-fake-news',
  'multimodal-rag',
];

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const { t } = useLanguage();

  const isDefaultView = selectedCategory === 'All' && searchQuery.trim() === '';

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.categories.includes(selectedCategory);

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        project.title.toLowerCase().includes(query) ||
        project.summary.toLowerCase().includes(query) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(query))
      );
    });
  }, [selectedCategory, searchQuery]);

  const displayedProjects = useMemo(() => {
    if (isDefaultView && !showAll) {
      return projects
        .filter((project) => project.featured)
        .sort((a, b) => featuredOrder.indexOf(a.id) - featuredOrder.indexOf(b.id));
    }
    return filteredProjects;
  }, [filteredProjects, isDefaultView, showAll]);

  return (
    <section id="projects" className="py-14 sm:py-16">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow={t('Featured Projects', 'Proyek Unggulan')}
            title={t('Selected work', 'Karya pilihan')}
          />
          <p className="font-mono text-xs text-[#64748B] tabular-nums dark:text-[#94A3B8]">
            {t(
              `Showing ${displayedProjects.length} of ${projects.length} case studies`,
              `Menampilkan ${displayedProjects.length} dari ${projects.length} studi kasus`
            )}
          </p>
        </div>

        {showAll && <div className="mt-8">
          <ProjectFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        </div>}

        {displayedProjects.length > 0 ? (
          <>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {displayedProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>

            {isDefaultView && projects.length > displayedProjects.length && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll(true)}
                  className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#111827] transition-colors hover:border-[#CBD5E1] hover:bg-[#F8FAFC] dark:border-slate-700 dark:bg-[#1E293B] dark:text-[#F8FAFC] dark:hover:border-slate-600 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {t(
                    `View all ${projects.length} projects`,
                    `Lihat semua ${projects.length} proyek`
                  )}
                </button>
              </div>
            )}

            {isDefaultView && showAll && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll(false)}
                  className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#64748B] transition-colors hover:border-[#CBD5E1] hover:text-[#111827] dark:border-slate-700 dark:bg-[#1E293B] dark:text-[#94A3B8] dark:hover:border-slate-600 dark:hover:text-[#F8FAFC] cursor-pointer"
                >
                  {t('Show featured 3 only', 'Tampilkan 3 proyek unggulan saja')}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="mt-10 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-10 text-center dark:border-slate-800 dark:bg-[#1E293B]">
            <p className="font-display text-base font-semibold text-[#111827] dark:text-[#F8FAFC]">
              {t('No matching case studies found', 'Tidak ada studi kasus yang cocok')}
            </p>
            <p className="mt-1.5 text-sm text-[#64748B] dark:text-[#94A3B8]">
              {t(
                'Try clearing your search term or switching back to all categories.',
                'Coba hapus kata kunci pencarian atau kembali ke semua kategori.'
              )}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex items-center rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white hover:bg-[#1D4ED8] dark:bg-[#60A5FA] dark:text-[#0F172A] cursor-pointer"
            >
              {t('Reset Filters', 'Reset Filter')}
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}
