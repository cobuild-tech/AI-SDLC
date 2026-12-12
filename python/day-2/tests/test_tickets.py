from fastapi.testclient import TestClient

from src.app import create_app

client = TestClient(create_app())


def ids(response_json: dict[str, list[dict[str, object]]]) -> list[object]:
    return [ticket["id"] for ticket in response_json["tickets"]]


def test_get_tickets_returns_all_tickets() -> None:
    response = client.get("/api/tickets")

    assert response.status_code == 200
    assert ids(response.json()) == [1, 2, 3, 4, 5]


def test_every_ticket_has_a_priority() -> None:
    response = client.get("/api/tickets")

    priorities = {ticket["priority"] for ticket in response.json()["tickets"]}
    assert priorities <= {"low", "medium", "high"}


def test_status_filter_returns_matching_tickets() -> None:
    assert ids(client.get("/api/tickets?status=open").json()) == [1, 4]
    assert ids(client.get("/api/tickets?status=in_progress").json()) == [2, 5]
    assert ids(client.get("/api/tickets?status=closed").json()) == [3]


def test_unknown_status_returns_400() -> None:
    response = client.get("/api/tickets?status=done")

    assert response.status_code == 400
    assert "error" in response.json()


def test_unknown_route_returns_a_json_404_response() -> None:
    response = client.get("/missing")

    assert response.status_code == 404
    assert response.json() == {"error": "Not found"}
