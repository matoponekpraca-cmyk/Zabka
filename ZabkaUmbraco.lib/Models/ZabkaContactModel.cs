using dufeksoft.lib.Mail;
using dufeksoft.lib.Model;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using ZabkaUmbraco.lib.Util;

namespace ZabkaUmbraco.lib.Models
{
    public class ZabkaContactModel
    {
        [Required(ErrorMessage = "Meno a priezvisko musí byť zadané")]
        [Display(Name = "Meno a priezvisko")]
        public string Name { get; set; }
        [Email(ErrorMessage = ModelUtil.invalidEmailErrMessage_Sk)]
        [Required(ErrorMessage = "E-mail musí byť zadaný")]
        [Display(Name = "E-mail")]
        public string Email { get; set; }
        [Required(ErrorMessage = "Správa musí byť zadaná")]
        [Display(Name = "Správa")]
        public string Text { get; set; }
        
        [Display(Name = "Heslo")]
        public string Password { get; set; }
        [Display(Name = "Potvrdenie hesla")]
        public string ConfirmPassword { get; set; }


        //[Display(Name = "Heslo")]
        //public string Password { get; set; }
        //[Display(Name = "Potvrdenie hesla")]
        //public string ConfirmPassword { get; set; }

        public bool SendContactRequest()
        {
            /*to co ulozim do paramlist si mozem nechat zobrazit v AppData>MailTemplates + util mailer dopisat*/
            List<TextTemplateParam> paramList = new List<TextTemplateParam>();
            paramList.Add(new TextTemplateParam("NAME", this.Name));
            paramList.Add(new TextTemplateParam("EMAIL", this.Email));
            paramList.Add(new TextTemplateParam("TEXT", this.Text));
            
            try 
            {
                // Odoslanie uzivatelovi
                return ZabkaMailer.SendMailTemplate(
                    "Vaša správa",
                    TextTemplate.GetTemplateText("ContactSendSuccess_Sk", paramList),
                    this.Email, null);
            }
            catch (Exception)
            {
                return false;
            }
        }
    }
}
