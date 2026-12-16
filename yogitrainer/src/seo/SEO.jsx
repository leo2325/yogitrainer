
import { Helmet } from "react-helmet-async";

const SITE_URL = "https://scherazadeyoga.fr";

export default function SEO({
  title = "Scherazade Yoga | Cours de yoga à Paris",
  description = "Découvrez les cours de yoga de Scherazade à Paris, ainsi que ses stages et retraites. Explorez les pratiques et trouvez votre prochain rendez-vous.",
  image = "/images/seo/og-image.avif",
  url = "/",
  type = "website",
  events = [],
}) {
  const canonicalUrl = new URL(url, SITE_URL).href;
  const imageUrl = new URL(image, SITE_URL).href;

  const eventSchema = events.length
    ? {
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: events.map((evt, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Event",
            name: evt.title,
            startDate: evt.startDate,
            ...(evt.endDate && { endDate: evt.endDate }),
            ...(evt.description && {
              description: evt.description,
            }),
            ...(evt.locationName && {
              location: {
                "@type": "Place",
                name: evt.locationName,
                ...(evt.locationAddress && {
                  address: evt.locationAddress,
                }),
              },
            }),
            ...(evt.img && {
              image: new URL(evt.img, SITE_URL).href,
            }),
            url: new URL(evt.url || url, SITE_URL).href,
          },
        })),
      }
    : null;

  return (
    <Helmet>
      <title>{title}</title>

      <meta name="description" content={description} />

      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content={type} />
      <meta property="og:locale" content="fr_FR" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {eventSchema && (
        <script type="application/ld+json">
          {JSON.stringify(eventSchema)}
        </script>
      )}
    </Helmet>
  );
}
