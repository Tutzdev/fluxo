from dataclasses import dataclass
from datetime import date
from decimal import Decimal


@dataclass(frozen=True, slots=True)
class StatementLine:
    occurred_on: date
    description: str
    amount: Decimal

    external_id: str | None = None


class StatementFormatError(ValueError):
    pass
