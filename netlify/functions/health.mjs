
export default async () => {
  const health = {
    success: true,
    service: "Spyglass AI",
    status: "healthy",
    version: "2.0.0",
    timestamp: new Date().toISOString(),
    checks: {
      server: "operational",
      api: "operational",
    },
  };

  return new Response(JSON.stringify(health), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
};
