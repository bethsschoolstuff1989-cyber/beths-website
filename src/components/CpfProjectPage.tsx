import { CPF_PROJECT_SECTIONS } from '../utils/navigation';
import { ScrollTriggeredVimeoEmbed } from './ScrollTriggeredVimeoEmbed';

export function CpfProjectPage() {
  return (
    <main className="portfolio-canvas relative w-full overflow-x-hidden bg-[#252525]">
      {CPF_PROJECT_SECTIONS.map((section) => (
        <section key={section.id} id={section.id} className="relative w-full bg-[#252525]">
          {section.type === 'vimeo' ? (
            <ScrollTriggeredVimeoEmbed
              id={section.id}
              src={section.src}
              title={section.title}
              paddingClass={section.paddingClass}
              preferAudio={section.preferAudio}
            />
          ) : (
            <img
              src={section.src}
              alt={section.alt}
              width={section.width}
              height={section.height}
              referrerPolicy="no-referrer"
              draggable={false}
              className="block w-full h-auto select-none"
            />
          )}
        </section>
      ))}
    </main>
  );
}
