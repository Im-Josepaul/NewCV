/**
 * Contact submission notification hook.
 *
 * Replace the body of this function with your existing Gmail token email
 * sender when you are ready to enable email alerts.
 *
 * @param {{ id: number, name: string, email: string, subject: string, message: string, createdAt: Date | string }} submission
 * @returns {Promise<{ sent: boolean, skipped?: boolean }>}
 */
export async function sendContactNotification(submission) {
  console.log(
    `[mailer] Notification stub triggered for contact_messages#${submission.id} ("${submission.subject}" from ${submission.name} <${submission.email}>). Wire up your Gmail token service in server/mailer.js to send emails.`
  );
  return { sent: false, skipped: true };
}
