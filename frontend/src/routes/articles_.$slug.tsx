import { createFileRoute, Link } from "@tanstack/react-router";
import { BlocksRenderer } from "@strapi/blocks-react-renderer";

// Funktion för att hämta artikel baserat på slug
async function getArticleBySlug(slug: string) {
  try {
    const res = await fetch(
      `http://127.0.0.1:1337/api/articles?filters[slug][$eq]=${slug}&populate=category`
    );

    if (!res.ok) return null;
    const data = await res.json();
    const article = data.data?.[0];

    if (!article) return null;

    // Returnera hela article objektet direkt
    return article;
  } catch (error) {
    console.error("Error fetching article:", error);
    return null;
  }
}

export const Route = createFileRoute("/articles_/$slug")({
  component: RouteComponent,
  loader: async ({ params }) => {
    const article = await getArticleBySlug(params.slug);
    return { article };
  },
});

function RouteComponent() {
  const { article } = Route.useLoaderData();

  if (!article) {
    return (
      <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
        <Link
          to="/articles"
          style={{ color: "#2563eb", marginBottom: "1rem", display: "block" }}
        >
          ← Tillbaka till artiklar
        </Link>
        <h1>Artikel hittades inte</h1>
      </div>
    );
  }

  // Extrahera data från Strapi-struktur
  const title = article.title || article.attributes?.title || "";
  const content = article.content || article.attributes?.content || null;
  const publishedAt =
    article.publishedAt || article.attributes?.publishedAt || null;
  const categoryData =
    article.category || article.attributes?.category?.data?.attributes;
  const categoryName = categoryData?.name || null;

  console.log("Rendering article with content:", content);

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto" }}>
      <Link
        to="/articles"
        style={{
          color: "#2563eb",
          marginBottom: "2rem",
          display: "inline-block",
          textDecoration: "none",
        }}
      >
        ← Tillbaka till artiklar
      </Link>

      <article>
        <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{title}</h1>

        {categoryName && (
          <span
            style={{
              display: "inline-block",
              padding: "0.5rem 1rem",
              backgroundColor: "#e0f2fe",
              color: "#0369a1",
              borderRadius: "16px",
              fontSize: "0.875rem",
              marginBottom: "2rem",
            }}
          >
            {categoryName}
          </span>
        )}

        {publishedAt && (
          <p style={{ color: "#6b7280", marginBottom: "2rem" }}>
            {new Date(publishedAt).toLocaleDateString("sv-SE")}
          </p>
        )}

        <div
          style={{
            lineHeight: "1.8",
            fontSize: "1.125rem",
            color: "#374151",
            marginTop: "2rem",
          }}
        >
          {content ? (
            <BlocksRenderer
              content={content}
              blocks={{
                paragraph: ({ children }) => (
                  <p style={{ marginBottom: "1.5rem", lineHeight: "1.8" }}>
                    {children}
                  </p>
                ),
                heading: ({ children, level }) => {
                  const styles = {
                    marginTop: "2rem",
                    marginBottom: "1rem",
                    fontWeight: "bold",
                  };
                  if (level === 1)
                    return (
                      <h1 style={{ ...styles, fontSize: "2rem" }}>
                        {children}
                      </h1>
                    );
                  if (level === 2)
                    return (
                      <h2 style={{ ...styles, fontSize: "1.75rem" }}>
                        {children}
                      </h2>
                    );
                  if (level === 3)
                    return (
                      <h3 style={{ ...styles, fontSize: "1.5rem" }}>
                        {children}
                      </h3>
                    );
                  return (
                    <h4 style={{ ...styles, fontSize: "1.25rem" }}>
                      {children}
                    </h4>
                  );
                },
                list: ({ children }) => (
                  <ul
                    style={{
                      marginBottom: "1.5rem",
                      paddingLeft: "2rem",
                      lineHeight: "1.8",
                    }}
                  >
                    {children}
                  </ul>
                ),
                image: ({ image }) => {
                  const imageUrl = image.url.startsWith("http")
                    ? image.url.replace("localhost", "127.0.0.1")
                    : `http://127.0.0.1:1337${image.url}`;
                  return (
                    <img
                      src={imageUrl}
                      alt={image.alternativeText || ""}
                      style={{
                        maxWidth: "100%",
                        height: "auto",
                        borderRadius: "8px",
                        margin: "1.5rem 0",
                      }}
                    />
                  );
                },
              }}
            />
          ) : (
            <p style={{ color: "#666", fontStyle: "italic" }}>
              Inget innehåll att visa
            </p>
          )}
        </div>
      </article>
    </div>
  );
}
