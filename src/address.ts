// The page action and API accept identical form data.
export async function validAddress(request: Request) {
  const data = await request.formData().catch(() => null)
  const values = data?.getAll('email')
  if (values?.length !== 1 || typeof values[0] !== 'string') return false
  const email = values[0].trim()
  return email.length <= 254 && /^[^\s@"<>]+@[^\s@"<>]+\.[^\s@"<>]+$/.test(email)
}
