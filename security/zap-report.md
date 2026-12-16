# ZAP by Checkmarx Scanning Report

ZAP by [Checkmarx](https://checkmarx.com/).


## Summary of Alerts

| Risk Level | Number of Alerts |
| --- | --- |
| High | 0 |
| Medium | 0 |
| Low | 0 |
| Informational | 4 |




## Insights

| Level | Reason | Site | Description | Statistic |
| --- | --- | --- | --- | --- |
| Low | Warning |  | ZAP errors logged - see the zap.log file for details | 2    |
| Low | Warning |  | ZAP warnings logged - see the zap.log file for details | 29    |
| Low | Exceeded Low |  | Percentage of network failures | 5 % |
| Info | Informational | http://localhost:3000 | Percentage of responses with status code 2xx | 59 % |
| Info | Informational | http://localhost:3000 | Percentage of responses with status code 3xx | 1 % |
| Info | Informational | http://localhost:3000 | Percentage of responses with status code 4xx | 38 % |
| Info | Informational | http://localhost:3000 | Percentage of endpoints with content type application/json | 14 % |
| Info | Informational | http://localhost:3000 | Percentage of endpoints with content type application/manifest+json | 1 % |
| Info | Informational | http://localhost:3000 | Percentage of endpoints with content type font/woff2 | 34 % |
| Info | Informational | http://localhost:3000 | Percentage of endpoints with content type image/png | 1 % |
| Info | Informational | http://localhost:3000 | Percentage of endpoints with content type image/svg+xml | 1 % |
| Info | Informational | http://localhost:3000 | Percentage of endpoints with content type text/css | 12 % |
| Info | Informational | http://localhost:3000 | Percentage of endpoints with content type text/html | 9 % |
| Info | Informational | http://localhost:3000 | Percentage of endpoints with content type text/javascript | 26 % |
| Info | Informational | http://localhost:3000 | Percentage of endpoints with method GET | 96 % |
| Info | Informational | http://localhost:3000 | Percentage of endpoints with method POST | 3 % |
| Info | Informational | http://localhost:3000 | Count of total endpoints | 154    |







## Alerts

| Name | Risk Level | Number of Instances |
| --- | --- | --- |
| Information Disclosure - Suspicious Comments | Informational | 15 |
| Modern Web Application | Informational | Systemic |
| Session Management Response Identified | Informational | 1 |
| User Agent Fuzzer | Informational | Systemic |
| Timestamp Disclosure - Unix | 				False Positives: | 1 |




## Alert Detail



### [ Information Disclosure - Suspicious Comments ](https://www.zaproxy.org/docs/alerts/10027/)



##### Informational (Medium)

### Description

The response appears to contain suspicious comments which may help an attacker.

* URL: http://localhost:3000/vendor/lenis/lenis.mjs
  * Node Name: `http://localhost:3000/vendor/lenis/lenis.mjs`
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: ` Whether or not the user is touching the scr`
  * Other Info: `The following pattern was used: \bUSER\b and was detected 4 times, the first in likely comment: "/**
	* Whether or not the user is touching the screen
	*/", see evidence field for the suspicious comment/snippet.`
* URL: http://localhost:3000/vendor/lenis/lenis.mjs
  * Node Name: `http://localhost:3000/vendor/lenis/lenis.mjs`
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `et up the animation from a starting value to`
  * Other Info: `The following pattern was used: \bFROM\b and was detected 3 times, the first in likely comment: "/**
	* Set up the animation from a starting value to an ending value
	* with optional parameters for lerping, duration, easing, ", see evidence field for the suspicious comment/snippet.`
* URL: http://localhost:3000/vendor/lenis/lenis.mjs
  * Node Name: `http://localhost:3000/vendor/lenis/lenis.mjs`
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `nt scroll animation where it is and sync Leni`
  * Other Info: `The following pattern was used: \bWHERE\b and was detected in likely comment: "/**
	* Stop the current scroll animation where it is and sync Lenis to the page
	*
	* Call it before something else scrolls the ", see evidence field for the suspicious comment/snippet.`
* URL: http://localhost:3000/vendor/three-addons/controls/OrbitControls.js
  * Node Name: `http://localhost:3000/vendor/three-addons/controls/OrbitControls.js`
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: ` controls. This can later be recovered with ``
  * Other Info: `The following pattern was used: \bLATER\b and was detected 2 times, the first in likely comment: "/**
	 * Save the current state of the controls. This can later be recovered with `reset()`.
	 */", see evidence field for the suspicious comment/snippet.`
* URL: http://localhost:3000/vendor/three-addons/controls/OrbitControls.js
  * Node Name: `http://localhost:3000/vendor/three-addons/controls/OrbitControls.js`
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `owards the position where the drag started`
  * Other Info: `The following pattern was used: \bWHERE\b and was detected in likely comment: "// update() resets the cursor zoom, so keep zooming towards the position where the drag started", see evidence field for the suspicious comment/snippet.`
* URL: http://localhost:3000/vendor/three-addons/controls/OrbitControls.js
  * Node Name: `http://localhost:3000/vendor/three-addons/controls/OrbitControls.js`
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `t { OrbitControls } from 'three/addons/contr`
  * Other Info: `The following pattern was used: \bFROM\b and was detected 7 times, the first in likely comment: "/**
 * Orbit controls allow the camera to orbit around a target.
 *
 * OrbitControls performs orbiting, dollying (zooming), and ", see evidence field for the suspicious comment/snippet.`
* URL: http://localhost:3000/vendor/three-addons/postprocessing/EffectComposer.js
  * Node Name: `http://localhost:3000/vendor/three-addons/postprocessing/EffectComposer.js`
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: ` { EffectComposer } from 'three/addons/postp`
  * Other Info: `The following pattern was used: \bFROM\b and was detected 4 times, the first in likely comment: "/**
 * Used to implement post-processing effects in three.js.
 * The class manages a chain of post-processing passes to produce ", see evidence field for the suspicious comment/snippet.`
* URL: http://localhost:3000/vendor/three-addons/postprocessing/OutputPass.js
  * Node Name: `http://localhost:3000/vendor/three-addons/postprocessing/OutputPass.js`
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `tings are extracted from the renderer.
 *
 *`
  * Other Info: `The following pattern was used: \bFROM\b and was detected 2 times, the first in likely comment: "/**
 * This pass is responsible for including tone mapping and color space conversion
 * into your pass chain. In most cases, th", see evidence field for the suspicious comment/snippet.`
* URL: http://localhost:3000/vendor/three-addons/postprocessing/Pass.js
  * Node Name: `http://localhost:3000/vendor/three-addons/postprocessing/Pass.js`
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `ort import { Pass } from 'three/addons/postp`
  * Other Info: `The following pattern was used: \bFROM\b and was detected 3 times, the first in likely comment: "/**
 * Abstract base class for all post processing passes.
 *
 * This module is only relevant for post processing with {@link We", see evidence field for the suspicious comment/snippet.`
* URL: http://localhost:3000/vendor/three-addons/postprocessing/RenderPass.js
  * Node Name: `http://localhost:3000/vendor/three-addons/postprocessing/RenderPass.js`
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `// TODO: Avoid using autoCl`
  * Other Info: `The following pattern was used: \bTODO\b and was detected in likely comment: "// TODO: Avoid using autoClear properties, see https://github.com/mrdoob/three.js/pull/15571#issuecomment-465669600", see evidence field for the suspicious comment/snippet.`
* URL: http://localhost:3000/vendor/three-addons/postprocessing/RenderPass.js
  * Node Name: `http://localhost:3000/vendor/three-addons/postprocessing/RenderPass.js`
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `port { RenderPass } from 'three/addons/postp`
  * Other Info: `The following pattern was used: \bFROM\b and was detected 2 times, the first in likely comment: "/**
 * This class represents a render pass. It takes a camera and a scene and produces
 * a beauty pass for subsequent post proc", see evidence field for the suspicious comment/snippet.`
* URL: http://localhost:3000/vendor/three-addons/postprocessing/ShaderPass.js
  * Node Name: `http://localhost:3000/vendor/three-addons/postprocessing/ShaderPass.js`
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `// TODO: Avoid using autoCl`
  * Other Info: `The following pattern was used: \bTODO\b and was detected in likely comment: "// TODO: Avoid using autoClear properties, see https://github.com/mrdoob/three.js/pull/15571#issuecomment-465669600", see evidence field for the suspicious comment/snippet.`
* URL: http://localhost:3000/vendor/three-addons/postprocessing/ShaderPass.js
  * Node Name: `http://localhost:3000/vendor/three-addons/postprocessing/ShaderPass.js`
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `port { ShaderPass } from 'three/addons/postp`
  * Other Info: `The following pattern was used: \bFROM\b and was detected 2 times, the first in likely comment: "/**
 * This pass can be used to create a post processing effect
 * with a raw GLSL shader object. Useful for implementing custom", see evidence field for the suspicious comment/snippet.`
* URL: http://localhost:3000/vendor/three-addons/postprocessing/UnrealBloomPass.js
  * Node Name: `http://localhost:3000/vendor/three-addons/postprocessing/UnrealBloomPass.js`
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `{ UnrealBloomPass } from 'three/addons/postp`
  * Other Info: `The following pattern was used: \bFROM\b and was detected 2 times, the first in likely comment: "/**
 * This pass is inspired by the bloom pass of Unreal Engine. It creates a
 * mip map chain of bloom textures and blurs them ", see evidence field for the suspicious comment/snippet.`
* URL: http://localhost:3000/vendor/three-addons/shaders/CopyShader.js
  * Node Name: `http://localhost:3000/vendor/three-addons/shaders/CopyShader.js`
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `port { CopyShader } from 'three/addons/shade`
  * Other Info: `The following pattern was used: \bFROM\b and was detected in likely comment: "/**
 * @module CopyShader
 * @three_import import { CopyShader } from 'three/addons/shaders/CopyShader.js';
 */", see evidence field for the suspicious comment/snippet.`


Instances: 15

### Solution

Remove all comments that return information that may help an attacker and fix any underlying problems they refer to.

### Reference



#### CWE Id: [ 615 ](https://cwe.mitre.org/data/definitions/615.html)


#### WASC Id: 13

#### Source ID: 3

### [ Modern Web Application ](https://www.zaproxy.org/docs/alerts/10109/)



##### Informational (Medium)

### Description

The application appears to be a modern web application. If you need to explore it automatically then the Client Spider may well be more effective than the standard one.

* URL: http://localhost:3000/check
  * Node Name: `http://localhost:3000/check`
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<a class="btn btn--green" :href="navUrl(route.lot)" target="_blank" rel="noopener" @click="trackNav">Google Maps 導航 <span class="arr">↗</span></a>`
  * Other Info: `Links have been found that do not have traditional href attributes, which is an indication that this is a modern web application.`
* URL: http://localhost:3000/qr
  * Node Name: `http://localhost:3000/qr`
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<script src="/vendor/gsap/gsap.min.js"></script>`
  * Other Info: `No links have been found while there are scripts, which is an indication that this is a modern web application.`
* URL: http://localhost:3000/scan%3Fspot=HS-1&src=hotspot
  * Node Name: `http://localhost:3000/scan (spot,src)`
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<a v-if="cert && src === 'ticket'" class="btn btn--red btn--block" :href="'/ticket-demo?cert=' + cert.code">返回繳費 <span class="arr">→</span></a>`
  * Other Info: `Links have been found that do not have traditional href attributes, which is an indication that this is a modern web application.`
* URL: http://localhost:3000/scan%3Fsrc=lot
  * Node Name: `http://localhost:3000/scan (src)`
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<a v-if="cert && src === 'ticket'" class="btn btn--red btn--block" :href="'/ticket-demo?cert=' + cert.code">返回繳費 <span class="arr">→</span></a>`
  * Other Info: `Links have been found that do not have traditional href attributes, which is an indication that this is a modern web application.`
* URL: http://localhost:3000/ticket-demo
  * Node Name: `http://localhost:3000/ticket-demo`
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<script type="importmap">{ "imports": { "vue": "/vendor/vue/vue.runtime.esm-browser.prod.js" } }</script>`
  * Other Info: `No links have been found while there are scripts, which is an indication that this is a modern web application.`

Instances: Systemic


### Solution

This is an informational alert and so no changes are required.

### Reference




#### Source ID: 3

### [ Session Management Response Identified ](https://www.zaproxy.org/docs/alerts/10112/)



##### Informational (Medium)

### Description

The given response has been identified as containing a session management token. The 'Other Info' field contains a set of header tokens that can be used in the Header Based Session Management Method. If the request is in a context which has a Session Management Method set to "Auto-Detect" then this rule will change the session management to use the tokens identified.

* URL: http://localhost:3000/api/views/start
  * Node Name: `http://localhost:3000/api/views/start ()({film,src,sid})`
  * Method: `POST`
  * Parameter: `token`
  * Attack: ``
  * Evidence: `token`
  * Other Info: `json:token`


Instances: 1

### Solution

This is an informational alert rather than a vulnerability and so there is nothing to fix.

### Reference


* [ https://www.zaproxy.org/docs/desktop/addons/authentication-helper/session-mgmt-id/ ](https://www.zaproxy.org/docs/desktop/addons/authentication-helper/session-mgmt-id/)



#### Source ID: 3

### [ User Agent Fuzzer ](https://www.zaproxy.org/docs/alerts/10104/)



##### Informational (Medium)

### Description

Check for differences in response based on fuzzed User Agent (eg. mobile sites, access as a Search Engine Crawler). Compares the response statuscode and the hashcode of the response body with the original response.

* URL: http://localhost:3000/api/views/start
  * Node Name: `http://localhost:3000/api/views/start ()({film,src,sid})`
  * Method: `POST`
  * Parameter: `Header User-Agent`
  * Attack: `Mozilla/4.0 (compatible; MSIE 6.0; Windows NT 5.1)`
  * Evidence: ``
  * Other Info: ``
* URL: http://localhost:3000/api/views/start
  * Node Name: `http://localhost:3000/api/views/start ()({film,src,sid})`
  * Method: `POST`
  * Parameter: `Header User-Agent`
  * Attack: `Mozilla/4.0 (compatible; MSIE 7.0; Windows NT 6.0)`
  * Evidence: ``
  * Other Info: ``
* URL: http://localhost:3000/api/views/start
  * Node Name: `http://localhost:3000/api/views/start ()({film,src,sid})`
  * Method: `POST`
  * Parameter: `Header User-Agent`
  * Attack: `Mozilla/4.0 (compatible; MSIE 8.0; Windows NT 6.1)`
  * Evidence: ``
  * Other Info: ``

Instances: Systemic


### Solution



### Reference


* [ https://owasp.org/www-project-web-security-testing-guide/ ](https://owasp.org/www-project-web-security-testing-guide/)



#### Source ID: 1

### [ Timestamp Disclosure - Unix ](https://www.zaproxy.org/docs/alerts/10096/)



##### 				False Positives: (False Positive)

### Description

A timestamp was disclosed by the application/web server. - Unix

* URL: http://localhost:3000/vendor/three/three.module.js
  * Node Name: `http://localhost:3000/vendor/three/three.module.js`
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `1645185067`
  * Other Info: `1645185067, which evaluates to: 2022-02-18 11:51:07.`


Instances: 1

### Solution

Manually confirm that the timestamp data is not sensitive, and that the data cannot be aggregated to disclose exploitable patterns.

### Reference


* [ https://cwe.mitre.org/data/definitions/200.html ](https://cwe.mitre.org/data/definitions/200.html)


#### CWE Id: [ 497 ](https://cwe.mitre.org/data/definitions/497.html)


#### WASC Id: 13

#### Source ID: 3


