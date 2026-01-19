# Fuck UofT Web Login

Every University of Toronto student is all too familiar with the frustration of the weblogin portal repeatedly prompting for reauthentication—often at an excessive and disruptive frequency. While automatic logouts may serve a security purpose across shared or public networks, they’re redundant for users on personal, password-protected devices. This script streamlines the login experience by automatically populating credentials and submitting the form—saving time, minimizing friction, and restoring a smoother workflow.

## Installation

1. Install a userscript manager extension like [Tampermonkey](https://www.tampermonkey.net/) or [Greasemonkey](https://www.greasespot.net/) in your web browser.
2. Create a new userscript and copy-paste the contents of `FuckUofTWebLogin.user.js` into it.
3. Save the script.
4. Navigate to the U of T weblogin portal. For the first time, you should find the `Set UofT Credentials` menu option in your userscript manager.
5. Enter your credentials when prompted. The script will store them securely in your browser's extension storage.
6. On subsequent visits to the weblogin portal, the script will automatically fill in your username and password and submit the form for you.

## dude wait how are you gonna store my password

This script uses the Tampermonkey/Greasemonkey `GM_setValue` and `GM_getValue` APIs to store your credentials locally in your browser's extension storage. This means your username and password are saved only on your device and are not transmitted or stored anywhere else. The credentials are used solely to autofill the login form on the U of T weblogin portal. However, as with any stored password, ensure your device is secure and that you trust the environment where this script runs.

## Disclaimer

This script is provided "as is" without any warranties. Use it at your own risk. The author is not responsible for any potential security risks or issues that may arise from using this script. Always ensure you are complying with the University of Toronto's IT policies and guidelines when using such scripts.

## License

**[Do What The Fuck You Want To](LICENSE).**
