
export default async (request) => {
  const headers = {
    "Content-Type": "application/json",
    "Cache-Control": "no-store",
  };

  if (request.method !== "GET") {
    return new Response(
      JSON.stringify({
        success: false,
        error: "Method not allowed",
      }),
      {
        status: 405,
        headers: {
          ...headers,
          Allow: "GET",
        },
      }
    );
  }

  const url = new URL(request.url);

  if (url.pathname.endsWith("/api/status") ||
      url.pathname.endsWith("/api")) {
    return new Response(
      JSON.stringify({
        success: true,
        service: "Spyglass AI",
        status: "operational",
        version: "2.0.0",
        timestamp: new Date().toISOString(),
        configuration: {
          aiProviderConfigured: Boolean(
            process.env.AI_API_KEY
          ),
          databaseConfigured: Boolean(
            process.env.DATABASE_URL
          ),
        },
      }),
      {
        status: 200,
        headers,
      }
    );
  }

  return new Response(
    JSON.stringify({
      success: false,
      error: "Not Found",
    }),
    {
      status: 404,
      headers,
    }
  );
};
