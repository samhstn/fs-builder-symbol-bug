const OK_STATUS = 200;

export function loader() {
  return new Response(JSON.stringify({ status: 'ok' }), {
    status: OK_STATUS,
    headers: { 'Content-Type': 'application/json' },
  });
}
