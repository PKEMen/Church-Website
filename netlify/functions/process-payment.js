// netlify/functions/process-payment.js
// Backend serverless function — processes Square card payments securely.
// Square SDK v42+ (Fern-generated) — uses SquareClient + SquareEnvironment.
// Reads SQUARE_ACCESS_TOKEN and SQUARE_LOCATION_ID from Netlify environment variables.

const { SquareClient, SquareEnvironment } = require('square');

const client = new SquareClient({
  token: process.env.SQUARE_ACCESS_TOKEN,
  environment: SquareEnvironment.Production,   // ← switch to SquareEnvironment.Production when going live
});

exports.handler = async (event) => {
  // Only allow POST
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
  };

  try {
    const body = JSON.parse(event.body || '{}');
    const { sourceId, locationId, amount, currency, note, donorEmail, donorName } = body;

    // Validate inputs
    if (!sourceId) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Missing payment token.' }),
      };
    }

    const amountInCents = Math.round(parseFloat(amount) * 100);
    if (!amountInCents || amountInCents < 100) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Amount must be at least $1.00.' }),
      };
    }

    // Create payment via Square API (v42 SDK)
    const response = await client.payments.create({
      sourceId,
      idempotencyKey: `vbci-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      amountMoney: {
        amount: BigInt(amountInCents),
        currency: currency || 'USD',
      },
      locationId: locationId || process.env.SQUARE_LOCATION_ID,
      note: note || 'VBCI Denver Donation',
      buyerEmailAddress: donorEmail || undefined,
      referenceId: donorName ? donorName.slice(0, 40) : undefined,
    });

    const payment = response.payment;

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        paymentId: payment.id,
        receiptUrl: payment.receiptUrl,
        amount: payment.amountMoney ? {
          amount: Number(payment.amountMoney.amount),
          currency: payment.amountMoney.currency,
        } : undefined,
      }),
    };

  } catch (err) {
    console.error('Square payment error:', err);

    // v42 SDK surfaces errors differently — check errors array first
    const message =
      err?.errors?.[0]?.detail ||
      err?.message ||
      'Payment could not be processed. Please try again.';

    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: message }),
    };
  }
};
