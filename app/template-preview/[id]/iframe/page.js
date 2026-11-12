import { notFound } from "next/navigation";
import { businessTypes } from "../../../../lib/businessTypes";
import { resolveSitePage } from "../../../../lib/pageResolver";
import SectionRenderer from "../../../../components/SectionRenderer";

export default async function TemplateIframePage({ params, searchParams }) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  const id = resolvedParams.id;
  const pageId = resolvedSearchParams.pageId || 'home';
  
  const template = businessTypes.find(t => t.id === id);
  if (!template) notFound();

  let sectionsToRender = template.defaultSections;
  if (template.defaultPages) {
    const { page: pageData } = resolveSitePage(template.defaultPages, pageId);
    if (pageData) {
      sectionsToRender = pageData.sections;
    }
  }

  return (
    <div className="w-full font-sans bg-white m-0 p-0 overflow-x-hidden">
      {sectionsToRender.map((section, index) => (
        <SectionRenderer 
          key={index} 
          type={section.type} 
          variant={section.variant} 
          data={section.data} 
          themeColor={template.theme_color} 
        />
      ))}
    </div>
  );
}
