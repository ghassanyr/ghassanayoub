/** Nothing to do here: the line this leaves in the nginx log is the record. */
export function POST() {
  return new Response(null, { status: 204 });
}
