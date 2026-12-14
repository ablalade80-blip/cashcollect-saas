export function reminderText({ customer, id, amount, due, lang = "en" }) {
  if (lang === "de") {
    return `Hallo ${customer},\n\nfreundliche Erinnerung: Rechnung ${id} über €${amount} (fällig am ${due}) ist noch offen.\n\nFalls bereits bezahlt, bitte ignorieren Sie diese Nachricht. Andernfalls nennen Sie uns bitte das voraussichtliche Zahlungsdatum.\n\nVielen Dank`;
  }
  return `Hello ${customer},\n\nFriendly reminder: invoice ${id} for €${amount} (due ${due}) is still outstanding.\n\nIf already paid, please ignore this message. Otherwise, please confirm the expected payment date.\n\nThank you`;
}
