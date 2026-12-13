// Order confirmation emails.
export function orderEmailHtml(order, customer) {
  return `<h1>Thanks, ${customer.name}!</h1><p>Your order #${order.id} for ${order.total_cents / 100} is confirmed.</p><p>Note: ${order.note}</p>`;
}

export async function sendEmail(to, html, apiKey) {
  console.log("sending email", { to, apiKey });
  const res = await fetch("https://api.mailer.example/send", {
    method: "POST",
    headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
    body: JSON.stringify({ to, html }),
  });
  return res.ok;
}
