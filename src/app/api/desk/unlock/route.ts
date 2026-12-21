/**
 * Free unlock removed — plan cookies were forgeable.
 * Paid desks unlock only via billing confirm (Waffo / NOW / USDT / Lemon) or ledger-backed login.
 */

export async function POST() {
  return Response.json(
    {
      error:
        'Unlock requires payment confirmation. Open /checkout/waffo (or crypto checkout), pay, then Confirm — or sign in with the email you paid with.',
      code: 'payment_required',
      checkout: '/pricing',
    },
    { status: 402 }
  );
}
