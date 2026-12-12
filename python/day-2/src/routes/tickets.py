from typing import cast, get_args

from fastapi import APIRouter
from fastapi.responses import JSONResponse

from src.models.ticket import Ticket, TicketStatus
from src.services.ticket_service import list_tickets

router = APIRouter()

STATUSES: tuple[str, ...] = get_args(TicketStatus)


@router.get("", response_model=None)
def get_tickets(status: str | None = None) -> dict[str, list[Ticket]] | JSONResponse:
    if status is not None and status not in STATUSES:
        return JSONResponse(
            status_code=400,
            content={"error": f"Invalid status. Use one of: {', '.join(STATUSES)}"},
        )
    return {"tickets": list_tickets(cast(TicketStatus | None, status))}
