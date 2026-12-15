import nodemailer, { type StreamSentMessageInfo, type Transporter } from 'nodemailer';
import { EmailSender, EmailConfig } from '../src/EmailSender';

/**
 * The one suite that runs the real mail component; every other suite of this package stands it in.
 * It pins the message a mailbox would receive when a caller hands the sender more than text: the
 * `list` option that writes the unsubscribe header, and two headers written by hand beside it.
 *
 * The sender is made on the real SMTP transport, so its own `createSmtpTransporter` runs the
 * component's `createTransport`. Its transporter is then replaced by the component's stream
 * transport, which composes the message exactly as a send would and hands the bytes back without
 * touching a network.
 */

const config: EmailConfig = {
  host: 'smtp.example.invalid',
  port: 465,
  secure: true,
  auth: { user: 'mailbox@example.invalid', pass: 'unused' },
  from: '"Example" <hi@example.com>',
};

/** The sender's private transporter, reached through a typed cast on the instance. */
type SenderInternals = { transporter?: Transporter };

/** Every value the composed message carries under one header name, unfolded, in order. */
const headerValues = (composed: string, name: string): string[] => {
  const head = composed.slice(0, composed.indexOf('\n\n')).replace(/\n[ \t]+/g, ' ');
  const prefix = `${name.toLowerCase()}:`;
  return head
    .split('\n')
    .filter((line) => line.toLowerCase().startsWith(prefix))
    .map((line) => line.slice(prefix.length).trim());
};

describe('EmailSender — the real mail component composes what the sender hands it', () => {
  const ORIGINAL_ENV = process.env;

  beforeEach(() => {
    process.env = { ...ORIGINAL_ENV };
    delete process.env.DEVELOPMENT;
    delete process.env.EMAIL_ALLOW_REAL_SEND;
    process.env.EMAIL_TRANSPORT = 'smtp';
  });

  afterAll(() => {
    process.env = ORIGINAL_ENV;
  });

  test('a message with a list unsubscribe and two headers written by hand is composed with the config sender, the recipient, the subject and each of the three headers exactly once', async () => {
    const sender = new EmailSender(config);
    const internals = sender as unknown as SenderInternals;
    expect(internals.transporter?.transporter.name).toBe('SMTP');

    const stream = nodemailer.createTransport({ streamTransport: true, buffer: true, newline: 'unix' });
    const sendMail = jest.spyOn(stream, 'sendMail');
    internals.transporter = stream;

    await sender.sendEmail({
      to: 'reader@example.org',
      subject: 'A note for readers',
      text: 'Hello.',
      list: { unsubscribe: 'https://example.com/unsubscribe/abc123' },
      headers: { 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click', Precedence: 'bulk' },
    });

    expect(sendMail).toHaveBeenCalledTimes(1);
    const info = (await sendMail.mock.results[0].value) as unknown as StreamSentMessageInfo;
    expect(info.envelope).toEqual({ from: 'hi@example.com', to: ['reader@example.org'] });
    const composed = info.message.toString();

    const from = headerValues(composed, 'From');
    expect(from).toHaveLength(1);
    expect(from[0]).toMatch(/^"?Example"? <hi@example\.com>$/);
    expect(headerValues(composed, 'To')).toEqual(['reader@example.org']);
    expect(headerValues(composed, 'Subject')).toEqual(['A note for readers']);
    expect(headerValues(composed, 'List-Unsubscribe')).toEqual(['<https://example.com/unsubscribe/abc123>']);
    expect(headerValues(composed, 'List-Unsubscribe-Post')).toEqual(['List-Unsubscribe=One-Click']);
    expect(headerValues(composed, 'Precedence')).toEqual(['bulk']);
  });
});
