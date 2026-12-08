"""Read a robots.txt body with the standard-library parser.

urllib.robotparser uses the first matching user-agent group and does not merge
it with the '*' group. A Googlebot group that does not repeat the '*' rules
will not inherit them. The skill says to read the file when that result looks wrong.
"""

from urllib.robotparser import RobotFileParser


def report(robots_text, page_url, agents=("*", "Googlebot")):
    sitemaps = []
    for line in robots_text.splitlines():
        if line.lower().startswith("sitemap:"):
            value = line.split(":", 1)[1].strip()
            if value:
                sitemaps.append(value)
    parser = RobotFileParser()
    parser.parse(robots_text.splitlines())
    return {
        "parser": "urllib.robotparser",
        "by_agent": {agent: parser.can_fetch(agent, page_url) for agent in agents},
        "sitemaps": sitemaps,
    }
