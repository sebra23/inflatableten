function setCookie(name, value, days) {

	var expires = "";

	if (days) {
		var date = new Date();
		date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
		expires = "; expires=" + date.toUTCString();
	}
	document.cookie = name + "=" + (value || "") + expires + "; path=/";
}


function getCookie(name) {

	var nameEQ = name + "=";
	var ca = document.cookie.split(";");

	for (var i = 0; i < ca.length; i++) {

		var c = ca[i];
		while (c.charAt(0) === " ") c = c.substring(1, c.length);
		if (c.indexOf(nameEQ) === 0)
			return c.substring(nameEQ.length, c.length);

	}

	return null;
}


// Parses a query string and returns an object with key-value pairs.
function parseQueryString(query) {

	var params = new URLSearchParams(query);
	var queryString = {};

	for (var pair of params.entries()) {

		var key = decodeURIComponent(pair[0]);
		var value = decodeURIComponent(pair[1]);

		if (typeof queryString[key] === "undefined") {

			queryString[key] = decodeURIComponent(value);

		} else if (typeof queryString[key] === "string") {

			var arr = [queryString[key], decodeURIComponent(value)];
			queryString[key] = arr;

		} else {

			queryString[key].push(decodeURIComponent(value));

		}
	}

	return queryString;
}

jQuery(document).ready(function() {

	addCookiebotEventListener();

	var query = window.location.search.substring(1);
	var qs = parseQueryString(query);

	var attrObj = {};

	if (qs.hasOwnProperty("gclid")) {
		attrObj.gclid = qs.gclid;
		attrObj.utm_medium = "cpc";
	}

	if (qs.hasOwnProperty("utm_tag")) {
		attrObj.utm_tag = qs.utm_tag;
	}

	if (qs.hasOwnProperty("utm_campaign")) {
		attrObj.utm_campaign = qs.utm_campaign;
	}

	if (qs.hasOwnProperty("utm_term")) {
		attrObj.utm_term = qs.utm_term;
	}

	if (qs.hasOwnProperty("utm_content")) {
		attrObj.utm_content = qs.utm_content;
	}

	var referrer = document.referrer;
	var currentUrl = window.location.href;


	if (qs.hasOwnProperty("utm_source")) {

		attrObj.utm_source = qs.utm_source;

	} else {

		if (qs.hasOwnProperty("gclid")) {

			attrObj.utm_source = "google";

		} else {

			if (referrer !== "" && referrer !== currentUrl) {
				if (referrer.includes("google")) { attrObj.utm_source = "google"; }
				else if (referrer.includes("bing")) { attrObj.utm_source = "bing"; }
				else if (referrer.includes("yahoo")) { attrObj.utm_source = "yahoo"; }
				else if (referrer.includes("duckduckgo")) { attrObj.utm_source = "duckduckgo"; }
				else if (referrer.includes("ask")) { attrObj.utm_source = "ask"; }
				else if (referrer.includes("aol")) { attrObj.utm_source = "aol"; }
				else if (referrer.includes("yandex")) { attrObj.utm_source = "yandex"; }
				else if (referrer.includes("baidu")) { attrObj.utm_source = "baidu"; }
				else if (referrer.includes("naver")) { attrObj.utm_source = "naver"; }
				else if (referrer.includes("facebook")) { attrObj.utm_source = "facebook"; }
				else if (referrer.includes("youtube")) { attrObj.utm_source = "youtube"; }
				else if (referrer.includes("whatsapp")) { attrObj.utm_source = "whatsapp"; }
				else if (referrer.includes("instagram")) { attrObj.utm_source = "instagram"; }
				else if (referrer.includes("twitter")) { attrObj.utm_source = "twitter"; }
				else if (referrer.includes("linkedin")) { attrObj.utm_source = "linkedin"; }
				else if (referrer.includes("snapchat")) { attrObj.utm_source = "snapchat"; }
				else if (referrer.includes("pinterest")) { attrObj.utm_source = "pinterest"; }
				else if (referrer.includes("reddit")) { attrObj.utm_source = "reddit"; }
				else if (referrer.includes("tiktok")) { attrObj.utm_source = "tiktok"; }
				else if (referrer.includes("telegram")) { attrObj.utm_source = "telegram"; }
				else if (referrer.includes("weibo")) { attrObj.utm_source = "weibo"; }
				else if (referrer.includes("vk")) { attrObj.utm_source = "vk"; }
				else if (referrer.includes("line")) { attrObj.utm_source = "line"; }
				else if (referrer.includes("discord")) { attrObj.utm_source = "discord"; }
				else if (referrer.includes("tumblr")) { attrObj.utm_source = "tumblr"; }
				else if (referrer.includes("mail.google")) { attrObj.utm_source = "mail.google"; }
				else if (referrer.includes("outlook")) { attrObj.utm_source = "outlook"; }
				else if (referrer.includes("mailchimp")) { attrObj.utm_source = "mailchimp"; }
				else if (referrer.includes("sendgrid")) { attrObj.utm_source = "sendgrid"; }
				else if (referrer.includes("campaignmonitor")) { attrObj.utm_source = "campaignmonitor"; }
				else if (referrer.includes("mail.yahoo")) { attrObj.utm_source = "mail.yahoo"; }
				else if (referrer.includes("hotmail")) { attrObj.utm_source = "hotmail"; }
				else if (referrer.includes("hubspot")) { attrObj.utm_source = "hubspot"; }
				else if (referrer.includes("activehosted")) { attrObj.utm_source = "activehosted"; }
				else { attrObj.utm_source = "unknown"; }
			}
		}
	}

	// Sets `attrObj.utm_medium` based on query string parameter `utm_medium`, specific query string parameters (gclid, fbclid, msclkid), or referrer keywords. If no match found, uses "direct".
	if (qs.hasOwnProperty("utm_medium")) {

		attrObj.utm_medium = qs.utm_medium;

	} else {

		// Google click ID - FB Click ID - Microsoft Click ID
		if (qs.hasOwnProperty("gclid") || qs.hasOwnProperty("fbclid") || qs.hasOwnProperty("msclkid")) {
			attrObj.utm_medium = "cpc";
		} else {

			if (referrer.includes("google") ||
				referrer.includes("bing") ||
				referrer.includes("yahoo") ||
				referrer.includes("duckduckgo") ||
				referrer.includes("ask") ||
				referrer.includes("aol") ||
				referrer.includes("yandex") ||
				referrer.includes("baidu") ||
				referrer.includes("naver")) {
				attrObj.utm_medium = "organic";

			} else if (referrer.includes("facebook") ||
				referrer.includes("youtube") ||
				referrer.includes("whatsapp") ||
				referrer.includes("instagram") ||
				referrer.includes("twitter") ||
				referrer.includes("linkedin") ||
				referrer.includes("snapchat") ||
				referrer.includes("pinterest") ||
				referrer.includes("reddit") ||
				referrer.includes("tiktok") ||
				referrer.includes("telegram") ||
				referrer.includes("weibo") ||
				referrer.includes("vk") ||
				referrer.includes("line") ||
				referrer.includes("discord") ||
				referrer.includes("tumblr")) {
				attrObj.utm_medium = "social";

			} else if (referrer.includes("mail.google") ||
				referrer.includes("outlook") ||
				referrer.includes("yahoo") ||
				referrer.includes("mailchimp") ||
				referrer.includes("sendgrid") ||
				referrer.includes("campaignmonitor") ||
				referrer.includes("mail.yahoo") ||
				referrer.includes("aol") ||
				referrer.includes("hotmail") ||
				referrer.includes("hubspot") ||
				referrer.includes("activehosted")) {
				attrObj.utm_medium = "email";

			} else if (referrer !== "" && referrer !== currentUrl) {

				attrObj.utm_medium = "referral";

			} else {

				attrObj.utm_medium = "direct";

			}
		}
	}

	// Retrieve client_id from GA cookie
	var gaClientId = getClientIdFromGaCookie();
	if (gaClientId && gaClientId !== "") {
		attrObj.client_id = gaClientId;
	}


	if (qs.hasOwnProperty("gclid") || qs.hasOwnProperty("fbclid") || qs.hasOwnProperty("msclkid")) {

		var cookie = getCookie("dd_attribution_js");

		// Overwrite the cookie
		setCookie("dd_attribution_js", JSON.stringify(attrObj), 1);

		// Update input fields with cookie values
		cookie = JSON.parse(cookie);

		Object.entries(cookie).forEach(function(entry) {

			var key = entry[0];
			var value = entry[1];
			var selector = "." + key + ".hidden-field input";

			jQuery(selector).val(value);
		});

	} else {

		var cookie = getCookie("dd_attribution_js");

		if (cookie !== null && typeof cookie !== "undefined") {

			cookie = JSON.parse(cookie);

			Object.entries(cookie).forEach(function(entry) {
				var key = entry[0];
				var value = entry[1];
				var selector = "." + key + ".hidden-field input";
				jQuery(selector).val(value);
			});

		} else {

			setCookie("dd_attribution_js", JSON.stringify(attrObj), 1);
		}
	}

});


// Delayed execution of updateClientIdInCookie after 2 seconds
setTimeout(function() {
	updateClientIdInCookie();
}, 1000);


// Updates the value of the 'client_id' property in the 'dd_attribution_js' cookie if the cookie exists.
function updateClientIdInCookie() {

	var cookieName = "dd_attribution_js";
	var cookie = getCookie(cookieName);

	if (cookie !== null && typeof cookie !== "undefined") {

		var existingCookie = JSON.parse(cookie);
		var gaClientId = getClientIdFromGaCookie();

		if (gaClientId && gaClientId !== "") {
			existingCookie.client_id = gaClientId;
		}

		// Update the cookie with the modified value
		setCookie(cookieName, JSON.stringify(existingCookie), 1);
	}
}


// Updates form fields with values from the 'dd_attribution_js' cookie if the cookie exists.
function updateFieldsWithCookie() {

	var cookieName = "dd_attribution_js";
	var cookie = getCookie(cookieName);

	if (cookie !== null && typeof cookie !== "undefined") {

		var existingCookie = JSON.parse(cookie);

		Object.entries(existingCookie).forEach(function(entry) {
			var key = entry[0];
			var value = entry[1];
			var selector = "." + key + ".hidden-field input";
			jQuery(selector).val(value);
		});
	}
}

// The setTimeout function executes 'updateFieldsWithCookie' after a 1-second delay. 
setTimeout(updateFieldsWithCookie, 1000);


// The 'getClientIdFromGaCookie' function extracts and returns the client ID from a Google Analytics (GA) cookie if found, or returns null.
function getClientIdFromGaCookie() {

	var gaCookie = getCookie("_ga");

	if (gaCookie) {

		var matches = gaCookie.match(/GA1\.[12]\.([^.]+)\.([^.]+)/g);

		if (matches) {
			var clientIdAndTimestamp = matches[0].replace(/\./g, ".");
			var clientId = clientIdAndTimestamp.split(".")[2];
			var timestamp = clientIdAndTimestamp.split(".")[3];
			var clientIdWithTimestamp = clientId + "." + timestamp;
			return clientIdWithTimestamp;
		}
	}
	return null;
}








////////////////////////////////// DD - COOKIEBOT FIX ////////////////////////////////

var dd_cookiebot_settings = {
	'max_retries': 5,
	'current_retries': 0,
	'cookiebot_found': false
};

function addCookiebotEventListener() {

	if (dd_cookiebot_settings.cookiebot_found) {
		return;
	} else {
		if (dd_cookiebot_settings.current_retries >= dd_cookiebot_settings.max_retries) {
			return;
		}
	}

	if (typeof Cookiebot != 'undefined') {

		dd_cookiebot_settings.cookiebot_found = true;

		window.addEventListener('CookiebotOnConsentReady', () => {

			if (Cookiebot.changed) {

				if (Cookiebot.declined) {
					// Set the cookie to invalid
					setCookie("dd_attribution_js", JSON.stringify({ 'utm_medium': 'COOKIEBOT_NOT_CONSENTED' }), 1);

				} else {
					document.location.reload();
				}
			}

		});
	}

	if (dd_cookiebot_settings.cookiebot_found == false && dd_cookiebot_settings.current_retries < dd_cookiebot_settings.max_retries) {
		dd_cookiebot_settings.current_retries = dd_cookiebot_settings.current_retries += 1;

		setTimeout(function() {
			addCookiebotEventListener();
		}, 300);
	}

}
