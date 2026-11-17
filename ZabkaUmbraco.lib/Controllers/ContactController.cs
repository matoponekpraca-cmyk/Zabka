using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Web.Mvc;
using Umbraco.Web.Mvc;
using ZabkaUmbraco.lib.Models;
using ZabkaUmbraco.lib.Util;

namespace ZabkaUmbraco.lib.Controllers
{
    [PluginController("Zabka")]
    public class ContactController : _BaseController
    {
        public ActionResult Index()
        {
            return View("ContactForm", new ZabkaContactModel());
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult HandleFormSubmit(ZabkaContactModel model)
        {
            // 1. Honeypot > ak sa vyplni skryte pole je to bot
            if (!HoneyPotOverovac.Overovac(model.Password, model.ConfirmPassword))
            {
                // ak sa zisti bot posle sa falosny uspech + presmerovanie 
                TempData["success"] = true;
                return RedirectToCurrentUmbracoPage();
            }

            // 2. Validácia modelu (napr. kontrola, ci su vyplnene povinne polia)
            if (!ModelState.IsValid)
            {
                return CurrentUmbracoPage();
            }

            // 3. Overenie reCAPTCHA na serveri (az po validacii, token sa da pouzit len raz) > dokumentacia
            string tokenRecaptcha = Request.Form["g-recaptcha-response"];
            if (!RecaptchaOverovac.Over(tokenRecaptcha))
            {
                ModelState.AddModelError("", "Potvrďte prosím, že nie ste robot.");
                return CurrentUmbracoPage();
            }

            // 4. Odoslanie e-mailu
            if (model.SendContactRequest())
            {
                TempData["success"] = true;
                return RedirectToCurrentUmbracoPage();
            }

            // 5. Ak odoslanie e-mailu zlyha, zobrazi sa chybova sprava
            ModelState.AddModelError("", "Odoslanie e-mailu zlyhalo. Skúste to prosím neskôr.");
            return CurrentUmbracoPage();
        }
    }
}


