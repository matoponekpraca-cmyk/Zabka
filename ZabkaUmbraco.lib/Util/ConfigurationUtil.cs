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
        public const string LoginFormId = "Zabka.LoginFormId";
        public const string AfterLoginFormId = "Zabka.AfterLoginFormId";
        public const string AfterPasswordResetFormId = "Zabka.AfterPasswordResetFormId";

        public static int GetPageId(string pageKey)
        {
            return int.Parse(ConfigurationManager.AppSettings[pageKey]);
        }
        public static string GetCfgValue(string cfgKey)
        {
            return ConfigurationManager.AppSettings[cfgKey];
        }
    }
}
