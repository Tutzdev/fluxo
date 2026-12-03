import re
import unicodedata

_NON_ALPHANUMERIC = re.compile(r"[^A-Z0-9]+")
_HAS_LETTER = re.compile(r"[A-Z]")


def normalize_description(description: str) -> str:
    without_accents = unicodedata.normalize("NFKD", description).encode("ascii", "ignore").decode()
    words = _NON_ALPHANUMERIC.split(without_accents.upper())

    return " ".join(word for word in words if _HAS_LETTER.search(word))
