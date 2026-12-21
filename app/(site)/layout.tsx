import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { JsonLd, WhatsAppFloat } from "@/components/ui";
import { getSettings } from "@/lib/content";
import { DEFAULT_DESCRIPTION, SITE_URL } from "@/lib/site";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer s={s} />
      <WhatsAppFloat number={s.whatsapp} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          "@id": `${SITE_URL}/#org`,
          name: "Nest3D",
          alternateName: "Nest 3D",
          url: SITE_URL,
          logo: `${SITE_URL}/icon.svg`,
          image: `${SITE_URL}/opengraph-image`,
          description: DEFAULT_DESCRIPTION,
          email: s.email,
          telephone: `+${s.whatsapp}`,
          areaServed: ["IN", "US", "GB", "AE", "AU", "CA"],
          knowsAbout: ["3D architectural rendering", "Walkthrough animation", "Interactive VR sales tool", "360° virtual tours", "Real-time 3D experiences"],
          address: s.offices.map((o) => ({ "@type": "PostalAddress", streetAddress: o.address, addressRegion: "Gujarat", addressCountry: "IN" })),
        }}
      />
    </>
  );
}
