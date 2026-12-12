from src.models.ticket import Ticket

tickets: list[Ticket] = [
    Ticket(id=1, title="Cannot sign in", status="open", priority="high"),
    Ticket(id=2, title="Invoice total is incorrect", status="in_progress", priority="medium"),
    Ticket(id=3, title="Export completed", status="closed", priority="low"),
    Ticket(id=4, title="Reset password email missing", status="open", priority="medium"),
    Ticket(id=5, title="VPN drops every hour", status="in_progress", priority="high"),
]
