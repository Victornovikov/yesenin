"""Interpret beat marks and resolve exact quotations in a stanza."""
import re


STRONG_VOWELS = "аеёиоуыэюяАЕЁИОУЫЭЮЯaeiouAEIOU"
WEAK_VOWELS = "yY"
SPLIT = re.compile(r"\s*(?:/|→|…|,)\s*")


def parse_marked(line):
    """Marked line -> list of [char, beat, accent, thread]."""
    out = []

    def walk(text, thread):
        i, beat, start = 0, False, None
        while i < len(text):
            if text.startswith("**", i):
                if beat:
                    mark_accent(out, start)
                else:
                    start = len(out)
                beat = not beat
                i += 2
            elif text[i] == "[":
                close = text.index("]", i)
                m = re.match(r"\{([a-z]+)\}", text[close + 1:])
                if not m:
                    raise ValueError(f"span without a thread tag: {text}")
                if beat:
                    raise ValueError(f"beat mark straddles a span: {text}")
                walk(text[i + 1:close], m.group(1))
                i = close + 1 + m.end()
            else:
                out.append([text[i], beat, False, thread])
                i += 1
        if beat:
            raise ValueError(f"unclosed beat mark: {text}")

    walk(line, None)
    return out


def mark_accent(chars, start):
    """Flag the stressed vowel of the beat syllable that begins at start."""
    for pool in (STRONG_VOWELS, WEAK_VOWELS):
        for c in chars[start:]:
            if c[0] in pool:
                c[2] = True
                return


def fragments(label):
    """'печаль / жаль' -> ['печаль', 'жаль']. Parenthesised notes are skipped."""
    if not label or label.strip().startswith("("):
        return []
    return [f.strip() for f in SPLIT.split(label) if f.strip()]


def find(fragment, text):
    """Whole-word matches of fragment in text. Single letters match case-sensitively."""
    flags = 0 if len(fragment) == 1 else re.IGNORECASE
    pattern = r"(?<!\w)" + re.escape(fragment) + r"(?!\w)"
    return [(m.start(), m.end()) for m in re.finditer(pattern, text, flags)]


def explicit_anchors(entries, lines):
    """Resolve [line, exact phrase, occurrence] triples to zero-based ranges."""
    if not isinstance(entries, list):
        raise ValueError("expected a list of anchors")
    for entry in entries:
        if not isinstance(entry, list) or len(entry) != 3:
            raise ValueError(f"expected [line, phrase, occurrence], got {entry!r}")
        line, phrase, occurrence = entry
        if (type(line) is not int or not 1 <= line <= len(lines)
                or not isinstance(phrase, str) or not phrase.strip()
                or type(occurrence) is not int or occurrence < 1):
            raise ValueError(f"invalid anchor {entry!r}")
        text = lines[line - 1]
        end = 0
        for _ in range(occurrence):
            start = text.find(phrase, end)
            if start < 0:
                raise ValueError(f"missing occurrence {occurrence} of {phrase!r} on line {line}")
            end = start + len(phrase)
        yield line - 1, start, end


def gloss_runs(line, anchors, features):
    """Fail on missing, overlapping or stale references instead of linking the wrong word."""
    for word, ids in anchors.items():
        if word not in line or not set(ids) <= features:
            raise ValueError(f"Invalid gloss link {word!r} in {line!r}")
    pattern = "|".join(map(re.escape, sorted(anchors, key=len, reverse=True)))
    found = set()
    for part in re.split(f"({pattern})", line):
        if part in anchors:
            found.add(part)
            yield {"t": part, "f": anchors[part]}
        else:
            yield {"t": part}
    if found != anchors.keys():
        raise ValueError(f"Overlapping gloss link in {line!r}")
