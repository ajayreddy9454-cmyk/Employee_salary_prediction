"""Formatting helpers for Indian Rupee (INR) and Lakhs Per Annum (LPA)."""


def format_inr(amount: float) -> str:
    """Format a numeric amount in Indian numbering system, e.g. ₹6,20,000."""
    rounded = int(round(amount))
    sign = "-" if rounded < 0 else ""
    digits = str(abs(rounded))
    if len(digits) <= 3:
        return f"{sign}₹{digits}"
    last_three = digits[-3:]
    rest = digits[:-3]
    groups = []
    while len(rest) > 2:
        groups.append(rest[-2:])
        rest = rest[:-2]
    if rest:
        groups.append(rest)
    formatted_rest = ",".join(reversed(groups))
    return f"{sign}₹{formatted_rest},{last_three}"


def to_lpa(amount_inr: float) -> float:
    """Convert annual INR salary to Lakhs Per Annum (LPA)."""
    return round(amount_inr / 100_000.0, 2)

