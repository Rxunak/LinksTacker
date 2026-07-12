export interface RestockEmailProps {
  recipientName: string;
  productName: string;
  productUrl: string;
  buyUrl: string;
  stopTrackingUrl: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Table-based, inline-styled HTML for the restock notification email.
 * Built for Gmail / Outlook (Word engine) / Apple Mail rendering, not for
 * the app's own Tailwind pipeline — Outlook drops flexbox, custom fonts and
 * most modern CSS, so layout leans on <table> and every style is inline.
 */
export function buildRestockEmailHtml({
  recipientName,
  productName,
  productUrl,
  buyUrl,
  stopTrackingUrl,
}: RestockEmailProps): string {
  const name = escapeHtml(recipientName);
  const product = escapeHtml(productName);
  const url = escapeHtml(productUrl);
  const buy = escapeHtml(buyUrl);
  const stop = escapeHtml(stopTrackingUrl);

  return `<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta http-equiv="X-UA-Compatible" content="IE=edge" />
<title>${product} is back in stock</title>
<!--[if mso]>
<noscript>
  <xml>
    <o:OfficeDocumentSettings>
      <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
  </xml>
</noscript>
<![endif]-->
<style>
  body, table, td { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
  table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
  img { -ms-interpolation-mode: bicubic; border: 0; line-height: 100%; outline: none; text-decoration: none; }
  body { margin: 0; padding: 0; width: 100% !important; height: 100% !important; }
  a { text-decoration: none; }
  @media screen and (max-width: 600px) {
    .kn-container { width: 100% !important; }
    .kn-px { padding-left: 24px !important; padding-right: 24px !important; }
  }
</style>
</head>
<body style="margin:0; padding:0; background-color:#F3D9E2; font-family: 'Jost', Arial, Helvetica, sans-serif;">
<div style="display:none; max-height:0; overflow:hidden; opacity:0;">${product} just came back in stock — go grab it before it sells out again.</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F3D9E2;">
  <tr>
    <td align="center" style="padding: 60px 20px;">

      <table role="presentation" class="kn-container" width="560" cellpadding="0" cellspacing="0" border="0" style="width:560px; max-width:560px; background-color:#FFFBFC; border-radius:22px; overflow:hidden;">

        <tr>
          <td align="center" bgcolor="#E85E82" style="background-color:#E85E82; background-image:linear-gradient(135deg,#FF6F91,#E85E82); padding: 36px 40px 30px;">
            <div style="font-family:'Cormorant Garamond', Georgia, serif; font-size:22px; font-weight:600; color:#ffffff; letter-spacing:0.5px;">
              Ki<span style="font-style:italic;">Notify</span>
            </div>
          </td>
        </tr>

        <tr>
          <td class="kn-px" align="center" style="padding: 44px 44px 12px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td align="center" bgcolor="#E6F6EC" style="background-color:#E6F6EC; border-radius:999px; padding:7px 18px;">
                  <span style="font-family:'Jost', Arial, sans-serif; font-size:11px; font-weight:500; letter-spacing:1.5px; text-transform:uppercase; color:#2F8F5B;">&#10003; Back in Stock</span>
                </td>
              </tr>
            </table>

            <h1 style="font-family:'Cormorant Garamond', Georgia, serif; font-style:italic; font-weight:500; font-size:30px; line-height:1.25; color:#6B3B4A; margin: 22px 0 14px;">
              Hi ${name}, it&rsquo;s back!
            </h1>

            <p style="font-family:'Jost', Arial, sans-serif; font-weight:300; font-size:15px; line-height:1.6; color:#9A5C6D; margin: 0 0 30px;">
              The item you&rsquo;ve been waiting for just came back in stock. It might not last long &mdash; go grab it before it sells out again.
            </p>
          </td>
        </tr>

        <tr>
          <td class="kn-px" style="padding: 0 44px 30px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#FDF1F4" style="background-color:#FDF1F4; border:1px solid rgba(176,69,95,0.15); border-radius:16px;">
              <tr>
                <td style="padding: 20px 22px;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                    <tr>
                      <td width="52" valign="middle" style="width:52px;">
                        <table role="presentation" width="52" height="52" cellpadding="0" cellspacing="0" border="0" bgcolor="#F3CBD9" style="background-color:#F3CBD9; border-radius:12px;">
                          <tr>
                            <td align="center" valign="middle" style="font-family:'Jost', Arial, sans-serif; font-size:9px; color:#B0455F;">IMG</td>
                          </tr>
                        </table>
                      </td>
                      <td width="16" style="width:16px; font-size:0; line-height:0;">&nbsp;</td>
                      <td valign="middle">
                        <div style="font-family:'Jost', Arial, sans-serif; font-size:15px; font-weight:500; color:#6B3B4A;">${product}</div>
                        <div style="font-family:'Jost', Arial, sans-serif; font-size:12px; color:#B0455F; opacity:0.8; margin-top:3px;">${url}</div>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <tr>
          <td class="kn-px" align="center" style="padding: 0 44px 40px;">
            <!--[if mso]>
            <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" href="${buy}" style="height:52px;v-text-anchor:middle;width:472px;" arcsize="27%" stroke="f" fillcolor="#E85E82">
            <w:anchorlock/>
            <center style="color:#ffffff;font-family:Arial,sans-serif;font-size:15px;font-weight:bold;">Go Buy It Now &rarr;</center>
            </v:roundrect>
            <![endif]-->
            <!--[if !mso]><!-->
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td align="center" bgcolor="#E85E82" style="background-color:#E85E82; background-image:linear-gradient(135deg,#FF6F91,#E85E82); border-radius:14px;">
                  <a href="${buy}" target="_blank" style="display:block; padding:16px; font-family:'Jost', Arial, sans-serif; font-size:15px; font-weight:500; letter-spacing:0.5px; color:#ffffff;">
                    Go Buy It Now &rarr;
                  </a>
                </td>
              </tr>
            </table>
            <!--<![endif]-->

            <div style="margin-top:20px; font-family:'Jost', Arial, sans-serif; font-size:12px; font-weight:300; color:#B0455F; opacity:0.7;">
              We&rsquo;ll keep watching in case it sells out &mdash;
              <a href="${stop}" style="color:#B0455F; text-decoration:underline;">stop tracking this item</a>
            </div>
          </td>
        </tr>

        <tr>
          <td align="center" style="border-top:1px solid rgba(176,69,95,0.1); padding: 22px 44px; font-family:'Jost', Arial, sans-serif; font-size:11px; font-weight:300; color:#B0455F; opacity:0.55;">
            sent with love, from KiNotify
          </td>
        </tr>

      </table>

    </td>
  </tr>
</table>
</body>
</html>
`;
}
