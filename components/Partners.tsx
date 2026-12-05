import { SectionGrid, type SectionItem } from "@/components/ui/section-grid";

export default function Partners() {
  const partners: SectionItem[] = [
    {
      name: "React India",
      link: "https://www.reactindia.io/?ref=chennaireact",
      image: "/partners/react-india.png",
    },
    {
      name: "React Nexus",
      link: "https://reactnexus.com/?ref=chennaireact",
      image: "/partners/react-nexus.jpeg",
    },
    {
      name: "JS Lovers",
      link: "https://twitter.com/jslovers_del?ref=chennaireact",
      image: "/partners/js-lovers.png",
    },
    {
      name: "GDG Chennai",
      link: "https://twitter.com/gdgchennai?ref=chennaireact",
      image: "/partners/gdg-chennai.png",
    },
    {
      name: "FOSS United Chennai",
      link: "https://fossunited.org/c/chennai?ref=chennaireact",
      image: "/partners/foss-united-chennai.png",
    },
    {
      name: "TechXConf",
      link: "https://techxconf.com/?ref=chennaireact",
      image: "/partners/techx.png",
    },
    {
      name: "Global Freelance Festival",
      link: "https://makerstribe.in/events/global-freelancers-festival/?ref=chennaireact",
      image: "/partners/global-freelance-festival.jpeg",
    },
    {
      name: "D3 Community",
      link: "https://digitaldreamersden.in/?ref=chennaireact",
      image: "/partners/d3-community.webp",
      objectFit: "contain",
    },
  ];

  return <SectionGrid title="Community Partners" items={partners} cardClassName="border border-slate-100 bg-white" />;
}
