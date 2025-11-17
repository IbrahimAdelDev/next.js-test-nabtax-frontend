let actuatorState = {
  pump: false,
  fan: false,
  led: false
};

export async function GET() {
  return Response.json(actuatorState);
}

export async function POST(req) {
  try {
    const body = await req.json();

    actuatorState = {
      ...actuatorState,
      ...body
    };

    return Response.json({ status: "updated", actuatorState });
  } catch (error) {
    return Response.json({ error: "Invalid data" }, { status: 400 });
  }
}
