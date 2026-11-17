using dufeksoft.lib.Mail;
using Newtonsoft.Json.Linq;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Net.Mail;
using System.Text;
using System.Threading.Tasks;
using ZabkaUmbraco.lib.Controllers;

namespace ZabkaUmbraco.lib.Util
{
    public class ZabkaMailer
    {
        /// <summary>
        /// Send an email using HTML template
        /// </summary>
        /// <param name="mailSubject">Mail subject</param>
        /// <param name="mailBody">Mail body</param>
        /// <param name="sendTo">Send to email address</param>
        public static bool SendMailTemplate(string mailSubject, string mailBody, string sendTo, Attachment attachement = null)
        {
            List<TextTemplateParam> paramList = new List<TextTemplateParam>();
            paramList.Add(new TextTemplateParam("EMAIL_SUBJ", mailSubject));
            paramList.Add(new TextTemplateParam("EMAIL_MSG", mailBody));
            paramList.Add(new TextTemplateParam("EMAIL_TO", sendTo));
            paramList.Add(new TextTemplateParam("WEB_ROOT", new _BaseControllerUtil().SiteRootUrl));

            MailProvider mailProvider = new MailProvider(null);
            return mailProvider.SendMail(mailSubject, TextTemplate.GetTemplateText("EmailOne_Sk", paramList), sendTo, null, attachement);
        }

        /// <summary>
        /// Send an email using HTML template
        /// </summary>
        /// <param name="mailSubject">Mail subject</param>
        /// <param name="mailBody">Mail body</param>
        /// <param name="sendTo">Send to email address</param>
        public static bool SendMailTemplateWithoutBcc(string mailSubject, string mailBody, string sendTo, Attachment attachement = null)
        {
            List<TextTemplateParam> paramList = new List<TextTemplateParam>();
            paramList.Add(new TextTemplateParam("EMAIL_SUBJ", mailSubject));
            paramList.Add(new TextTemplateParam("EMAIL_MSG", mailBody));
            paramList.Add(new TextTemplateParam("EMAIL_TO", sendTo));
            paramList.Add(new TextTemplateParam("WEB_ROOT", new _BaseControllerUtil().SiteRootUrl));

            MailProvider mailProvider = new MailProvider(null);
            mailProvider.UseSendToBcc = false;
            mailProvider.SendToBcc = null;
            return mailProvider.SendMail(mailSubject, TextTemplate.GetTemplateText("EmailOne_Sk", paramList), sendTo, null, attachement);
        }
    }
    public static class RecaptchaOverovac
    {
        private const string AdresaOverenia = "https://www.google.com/recaptcha/api/siteverify";

        // Vráti true len vtedy, keď Google potvrdí, že token je platný.
        // Pri akejkoľvek chybe vráti false (zlyhanie = neprejde).
        public static bool Over(string tokenOdPouzivatela)
        {
            if (string.IsNullOrWhiteSpace(tokenOdPouzivatela))
                return false;

            string tajnyKluc = ConfigurationManager.AppSettings["recaptchaSecretKey"];
            if (string.IsNullOrWhiteSpace(tajnyKluc))
                return false;

            try
            {
                ServicePointManager.SecurityProtocol |= SecurityProtocolType.Tls12;

                // Task.Run zabráni zablokovaniu (deadlocku) pri volaní z ASP.NET
                string odpoved = Task.Run(() => PoslatNaOverenie(tajnyKluc, tokenOdPouzivatela))
                                     .GetAwaiter().GetResult();

                JObject json = JObject.Parse(odpoved);
                return json.Value<bool?>("success") == true;
            }
            catch (Exception)
            {
                return false; // sem neskôr pridať logovanie (bez tokenu a kľúča)
            }
        }

        private static async Task<string> PoslatNaOverenie(string tajnyKluc, string token)
        {
            using (HttpClient klient = new HttpClient { Timeout = TimeSpan.FromSeconds(10) })
            {
                // FormUrlEncodedContent správne zakóduje hodnoty
                FormUrlEncodedContent obsah = new FormUrlEncodedContent(new Dictionary<string, string>
                {
                    { "secret", tajnyKluc },
                    { "response", token }
                });

                HttpResponseMessage odpoved = await klient.PostAsync(AdresaOverenia, obsah);
                odpoved.EnsureSuccessStatusCode();
                return await odpoved.Content.ReadAsStringAsync();
            }
        }
    }

    public static class HoneyPotOverovac
    {
        // Vráti true len vtedy, keď honeypot je prázdny.
        // Pri zadanom texte (zlyhanie = neprejde).
        public static bool Overovac(string inputone, string inputtwo)
        {
            if (!string.IsNullOrEmpty(inputone) || !string.IsNullOrEmpty(inputtwo))
            {
                return false; // ak je vyplnený, je to spam
            }
            return true; // prázdny honeypot je OK

        }

    }
}

