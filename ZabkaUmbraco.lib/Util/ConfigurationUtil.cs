using System;
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ZabkaUmbraco.lib.Util
{
    public abstract class ConfigurationUtil
    {
        //public const string EcommerceAfterLoginFormId = "naplnspajzu.Ecommerce.AfterLoginFormId";

        public static int GetPageId(string pageKey)
        {
            return int.Parse(ConfigurationManager.AppSettings[pageKey]);
        }
    }
}
