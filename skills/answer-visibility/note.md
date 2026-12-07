# Answer visibility note

One question, one page, one day. A hit is a record of this call. It is not a share of voice and not a ranking.

- Question asked:
- Target page:
- Date (UTC):
- Who ran the check:

## Can the page be quoted?

From `audit_page.py`, not from memory.

- noindex:
- nosnippet:
- Question-shaped headings and the text under them:
- Could a person read the first two sentences aloud and have the question answered?
- Is that answer in the page's own words, rather than only in an image or a script?

## What Grok did on this call

- How the call was made: this session's web search, or `skills/lib/grok.py --web`
- Model, if the API was used:
- Target URL named in the question? (It should not be.)
- URLs in `citations` (encountered during search):
- URLs the answer text actually links with `[[n]](url)`:
- Target URL in the encountered list:
- Target URL in the linked list:

## Optional: when search is limited to the site

Only if you ran a second call with the site in `allowed_domains`. This answers a different question: whether Grok can quote the page when it is allowed to read that domain. It does not answer whether Grok would choose the page.

- Domains allowed:
- Could the answer quote the page?
- Quote, with the citation URL:

## Not claimed

This note does not say the page will be a featured snippet, a voice result, or a citation tomorrow.
