# Triple Moon Radio & Television Network
Public website under Bloodline Entertainment & Media Group. No temple member data or secrets belong in this repository.
## Publish
Enable Settings > Pages > Deploy from a branch > main > /(root). GitHub Pages is free for public repositories.
## Original artwork
Upload the assets from the previously prepared Triple_Moon_Network_Upgrade.zip to assets/ (masthead.webp, guardian-left.webp, guardian-right.webp, radio.webp, hood.webp, witchcraft.webp). Responsive vector/CSS fallbacks are included until the original binary assets are uploaded. No claim is made that the fallback exactly reproduces the approved image.
## Radio
Live365 station a37882 embed pattern is included; confirm with the official Listen > Embeds player code and test audio. The station-profile link is a fallback. Browsers can require a play gesture.
## Television
In programming.js add authorized program objects: {title:'actual title',category:'witchcraft'|'interviews'|'special',type:'youtube'|'mp4'|'hls',source:'approved YouTube ID or HTTPS media URL',live:false}. Native HLS support varies. Continuous viewer-side rotation attempts muted autoplay, then allows sound on user request and is not a server-side synchronized channel. The public podcast archive is configured. Witchcraft TV is excluded from the YouTube rotation and uses only its official website. The in-site website viewer is optional and may be blocked by the provider; an external official link is always present. A dedicated stream embed must be confirmed with the provider. Rev. Raven is an independent category with no confirmed source. Upcoming broadcasts appear in a separate schedule. Do not rebroadcast third-party wrestling footage or private temple worship. Set live:true only for actual live feeds.
## Book and schedule
Add the real title, description, purchaseUrl and optional coverUrl to book. Review interview and Witchcraft TV schedule before launch. No fictitious book or video links.
## Security
No personal profile, account secrets or payment data. A separate temple portal is linked. GitHub authentication controls publishing; this public site does not contain an admin login.

## Search indexing
Canonical homepage: https://bloodline-media.github.io/triple-moon-network/
Sitemap: https://bloodline-media.github.io/triple-moon-network/sitemap.xml
Use Google Search Console URL-prefix property for the exact project URL, verify ownership with Google's HTML file or meta tag, submit sitemap.xml, and request indexing. Use Bing Webmaster Tools to submit the same sitemap. GitHub project Pages serves robots.txt under the project path; only a host-root robots.txt governs crawling. No host-root repository was modified. Sitemap submission and search-engine inclusion are not guaranteed by this code change.

Rev. Raven's independent YouTube channel: https://www.youtube.com/@SelenaGreenfield/streams. Public replay catalog includes 50 recent streams; this is a snapshot, not a live automatic feed. Public embeds only; no downloads or unauthorized restreams. Witchcraft TV remains official website only.

## Witchcraft TV web player
The Roku channel does not itself supply a browser player URL. Harold must authorize https://bloodline-media.github.io/triple-moon-network/ in Strimm Website Embed Settings and supply the generated embed code or an authorized browser-compatible stream. Do not bypass domain restrictions or infer a private stream address. Until then, display the official site and Strimm links and an explicit pending status, not a blank iframe. If the owner provides a script embed, integrate it according to Strimm instructions rather than treating it as an iframe URL.

## Recovered original Netlify player
The owner-provided triple-moon-radio-website.zip contains the original iframe.strimm.com/HaroldCarter/WitchcraftTV player. Its exact src, query, fragment, playback permissions and referrer policy are preserved in programming.js and the main-TV player. The iframe load event is not proof of video playback. Verify on the deployed GitHub Pages domain; the streaming provider can still restrict embedding or autoplay. No access restrictions are bypassed. The Live365 embed in the archive matches the current station embed. Rev. Raven remains independent.
