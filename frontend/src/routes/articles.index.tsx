import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/articles/")({
  component: RouteComponent,
  loader: async () => {
    const res = await fetch(
      "http://localhost:1337/api/articles?populate=category"
    );
    const data = await res.json();
    return { articles: data.data };
  },
});

function RouteComponent() {
  const { articles } = Route.useLoaderData();
  return (
    <main>
      <h1
        style={{
          fontSize: "2.5rem",
          marginBottom: "2rem",
          color: "#333",
        }}
      >
        Articles
      </h1>

      <div
        style={{
          display: "grid",
          gap: "2rem",
          listStyle: "none",
          padding: 0,
        }}
      >
        {articles.map((a: any) => {
          const attrs = a.attributes ?? a;
          const slug = attrs.slug;
          const title = attrs.title;
          const publishedAt = attrs.publishedAt;
          const content = attrs.content;
          const categoryName =
            attrs.category?.data?.attributes?.name ??
            attrs.category?.name ??
            attrs.category ??
            null;

          return (
            <article
              key={a.id}
              style={{
                background: "white",
                borderRadius: "8px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                padding: "2rem",
                transition: "box-shadow 0.3s ease",
                cursor: "pointer",
              }}
            >
              <Link
                to="/articles/$slug"
                params={{ slug }}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <h2
                  style={{
                    fontSize: "1.8rem",
                    marginTop: 0,
                    marginBottom: "1rem",
                    color: "#2563eb",
                    cursor: "pointer",
                  }}
                >
                  {title}
                </h2>
              </Link>

              {categoryName && (
                <div style={{ marginBottom: "0.75rem" }}>
                  <span
                    style={{
                      display: "inline-block",
                      padding: "0.35rem 0.75rem",
                      backgroundColor: "#e0f2fe",
                      color: "#0369a1",
                      borderRadius: "9999px",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                    }}
                  >
                    {categoryName}
                  </span>
                </div>
              )}

              <div
                style={{
                  lineHeight: "1.6",
                  color: "#4b5563",
                  marginBottom: "1.5rem",
                }}
              >
                {content &&
                  Array.isArray(content) &&
                  content.map((block: any, i: number) => (
                    <div key={i} style={{ marginBottom: "1rem" }}>
                      {block.children &&
                        block.children.map((child: any, j: number) => (
                          <span key={j} style={{ fontSize: "1.1rem" }}>
                            {child.text}
                          </span>
                        ))}
                      {block.image && (
                        <img
                          src={block.image.url}
                          alt={block.image.alternativeText || ""}
                          style={{
                            maxWidth: "100%",
                            height: "auto",
                            borderRadius: "6px",
                            marginTop: "1rem",
                            display: "block",
                          }}
                        />
                      )}
                    </div>
                  ))}
              </div>

              <p
                style={{
                  fontSize: "0.9rem",
                  color: "#6b7280",
                  margin: 0,
                  borderTop: "1px solid #e5e7eb",
                  paddingTop: "1rem",
                  marginBottom: "1rem",
                }}
              >
                {publishedAt
                  ? `Published: ${new Date(publishedAt).toLocaleDateString()}`
                  : ""}
              </p>

              <Link
                to="/articles/$slug"
                params={{ slug }}
                style={{
                  textDecoration: "none",
                  display: "block",
                  backgroundColor: "#2563eb",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  padding: "0.75rem 1.5rem",
                  fontSize: "1rem",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "background-color 0.2s",
                  width: "100%",
                  textAlign: "center",
                  boxSizing: "border-box",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#1d4ed8";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#2563eb";
                }}
              >
                Go to Article →
              </Link>
            </article>
          );
        })}
      </div>
    </main>
  );
}
