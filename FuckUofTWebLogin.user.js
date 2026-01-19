// ==UserScript==
// @name         Fuck UofT Web Login
// @namespace    https://www.kev1nweng.space
// @version      1.0
// @description  Automatically fill in username and password for U of T weblogin portal.
// @author       kev1nweng
// @license      AGPL-3.0
// @match        https://idpz.utorauth.utoronto.ca/idp/profile/SAML2/Redirect/SSO*
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_registerMenuCommand
// ==/UserScript==

(function () {
  "use strict";

  const credentials = {
    username: GM_getValue("uoft_username"),
    password: GM_getValue("uoft_password")
  };

  GM_registerMenuCommand("Set UofT Credentials", () => {
    const u = prompt("Please enter your UTORid", credentials.username || "");
    const p = prompt("Please enter your password", credentials.password || "");
    if (u !== null && p !== null) {
      GM_setValue("uoft_username", u);
      GM_setValue("uoft_password", p);
      alert("Credentials saved. The page will refresh to apply changes.");
      location.reload();
    }
  });

  const checkInterval = setInterval(() => {
    const errorMsg =
      document.body.innerText.includes("Your username or password is wrong.") ||
      document.body.innerText.includes("Your account is locked");
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const loginButton = document.getElementById("login-btn");

    if (errorMsg) {
      console.log("FuckUofTWebLogin: Login failed. Stopping auto-login.");
      clearInterval(checkInterval);
      return;
    }

    if (usernameInput && passwordInput && loginButton) {
      clearInterval(checkInterval);
      if (credentials.username && credentials.password) {
        usernameInput.value = credentials.username;
        passwordInput.value = credentials.password;
        loginButton.click();
      } else {
        const msg = "FuckUofTWebLogin: Please use the Userscript menu to set your username and password.";
        console.log(msg);
        alert(msg);
      }
    }
  }, 500);
})();
