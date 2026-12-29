/**
 * Wikid - MediaWiki API Client for Bot Operations
 *
 * A comprehensive MediaWiki client that handles authentication,
 * session management, and API interactions for bot operations.
 *
 * @example
 * ```javascript
 * const wikid = new Wikid({
 *   baseUrl: "https://wiki.example.com",
 *   botUsername: "MyBot",
 *   botPassword: "password123",
 *   private: false
 * })
 *
 * await wikid.login()
 * const response = await wikid.post("api.php", {
 *   action: "edit",
 *   title: "Test Page",
 *   text: "Hello World"
 * })
 * ```
 */
export default class Wikid {
    #private;
    /**
     * Create a new Wikid instance
     *
     * @param {object} options - Configuration options
     * @param {string} options.baseUrl - Base URL of the MediaWiki instance
     * @param {string} options.botUsername - Bot username for authentication
     * @param {string} options.botPassword - Bot password for authentication
     * @param {boolean} [options.private] - Whether this is a private wiki requiring auth for reads
     */
    constructor(options?: {
        baseUrl: string;
        botUsername: string;
        botPassword: string;
        private?: boolean;
    });
    /**
     * Authenticate with MediaWiki and obtain session tokens
     *
     * @returns {Promise<{ok: boolean, error?: Error}>} Result object
     * @throws {Error} When authentication fails or credentials are invalid
     */
    login(): Promise<{
        ok: boolean;
        error?: Error;
    }>;
    /**
     * Get or fetch a token of specified type
     *
     * @param {string} [type] - Token type (login, watch, patrol, etc.) Defaults to csrf
     * @param {boolean} [useOverride] - Whether to use login check override
     * @private
     * @returns {Promise<string>} Token value
     */
    private #getToken;
    /**
     * Retrieve login token from MediaWiki API
     *
     * @private
     * @returns {Promise<string>} Login token
     */
    private #getLoginToken;
    /**
     * Retrieve CSRF token for editing operations
     *
     * @private
     * @returns {Promise<string>} CSRF token
     */
    private #getCsrfToken;
    /**
     * Validate required configuration before operations
     *
     * @param {symbol} [override] - Internal override for token fetch
     * @private
     * @throws {Error} When required configuration is missing
     */
    private #validate;
    /**
     * Validate authentication state before authenticated operations
     *
     * @param {symbol} [override] - Internal override for token fetch
     * @private
     * @throws {Error} When not properly authenticated
     */
    private #validateAfterLogin;
    /**
     * Clear authentication state and logout
     */
    logout(): void;
    /**
     * Perform POST request to MediaWiki API
     *
     * @param {string} path - API endpoint path
     * @param {object} data - Form data to send
     * @returns {Promise<object>} Parsed JSON response from MediaWiki API
     * @throws {Error} When request fails or data is invalid
     */
    post(path: string, data: object): Promise<object>;
    /**
     * Perform GET request to MediaWiki API
     *
     * @param {string} path - API endpoint path
     * @param {object} [params] - Query parameters object
     * @param {symbol} [override] - Internal override for CSRF token fetch
     * @returns {Promise<object>} Parsed JSON response from MediaWiki API
     * @throws {Error} When request fails
     */
    get(path: string, params?: object, override?: symbol): Promise<object>;
    /**
     * Update cookie store from response headers
     *
     * @private
     * @param {string|Array<string>} setCookieHeaders - Set-Cookie header value(s) from response
     */
    private #updateCookies;
    /**
     * Get request headers including authentication cookies
     *
     * @private
     * @returns {Headers} Headers object with cookies
     */
    private #getCookieHeader;
}
//# sourceMappingURL=Wikid.d.ts.map