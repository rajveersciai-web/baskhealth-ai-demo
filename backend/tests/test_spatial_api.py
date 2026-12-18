import pytest
from fastapi.testclient import TestClient
from backend.main import app, init_db
from backend.database import fetch_chunks_for_tenant

client = TestClient(app)

def setup_module(module):
    init_db()

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["database"] == "connected"

def test_tenant_query_retrieval():
    response = client.post("/v1/retrieve", json={
        "tenant_id": "bask_telehealth_core",
        "query": "Multi-Tenant Telehealth & E-Prescribing Architecture SQS"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "bask_telehealth_core"
    assert "synthesized_answer" in data
    assert len(data["citations"]) > 0
    assert 0.0 <= data["semantic_score"] <= 1.0

def test_bask_tenant_has_six_domain_chunks():
    chunks = fetch_chunks_for_tenant("bask_telehealth_core")
    assert len(chunks) == 6
    assert any("Clinical Contraindication" in chunk["title"] for chunk in chunks)
    assert any("Pharmacy Network & Formulary" in chunk["title"] for chunk in chunks)

def test_tenant_isolation():
    # Query for bask_telehealth_core
    resp_bask = client.post("/v1/retrieve", json={
        "tenant_id": "bask_telehealth_core",
        "query": "AWS SQS EventBridge prescription routing"
    })
    assert resp_bask.status_code == 200
    data_bask = resp_bask.json()
    for cite in data_bask["citations"]:
        assert "Vector Knowledge Index v4" not in cite["content"]

    # Query for agentpress
    resp_agent = client.post("/v1/retrieve", json={
        "tenant_id": "agentpress",
        "query": "Vector Knowledge Index v4"
    })
    assert resp_agent.status_code == 200
    data_agent = resp_agent.json()
    assert data_agent["resolved_tenant"] == "agentpress"
    assert len(data_agent["citations"]) > 0

def test_pydantic_validation_error():
    # Missing query should fail validation (HTTP 422)
    response = client.post("/v1/retrieve", json={
        "tenant_id": "bask_telehealth_core"
    })
    assert response.status_code == 422

def test_tenant_auto_fallback():
    # If tenant_id is omitted or empty, defaults to bask_telehealth_core
    response = client.post("/v1/retrieve", json={
        "query": "AWS SQS"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "bask_telehealth_core"

def test_vague_query_fails_closed_and_preserves_tenant_isolation():
    response = client.post("/v1/retrieve", json={
        "tenant_id": "bask_telehealth_core",
        "query": "vague_indirect_test_query_xyz"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "bask_telehealth_core"
    assert data["query_rewritten"] is False
    assert data["citations"] == []
    assert data["audit_trace"]["status"] == "abstained"
    assert data["confidence_score"] < 0.25

def test_legacy_tenant_query_rewrite_stays_isolated():
    response = client.post("/v1/retrieve", json={
        "tenant_id": "agentpress",
        "query": "completely_obscure_query_999"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "agentpress"
    assert data["query_rewritten"] is True
    assert data["rewritten_query"]
    assert data["citations"]
    assert all("Multi-Tenant Telehealth" not in cite["content"] for cite in data["citations"])

def test_unknown_tenant_does_not_fall_back_to_bask_data():
    response = client.post("/v1/retrieve", json={
        "tenant_id": "unknown_clinic",
        "query": "Bask Health telehealth e-prescribing"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "unknown_clinic"
    assert data["citations"] == []
    assert data["audit_trace"]["status"] == "abstained"

def test_workflow_queries_return_distinct_citations_and_facts():
    queries = [
        "Audit multi-tenant SQL schema isolation & clinical dosage safety gates",
        "Inspect AWS SQS / EventBridge idempotent e-prescription routing & retry queue",
        "Benchmark sub-20ms pharmacy formulary & drug-interaction cache lookup",
        "What is Bask Health and how does its e-prescribing backbone work?",
    ]
    results = []
    for query in queries:
        response = client.post("/v1/retrieve", json={"query": query})
        assert response.status_code == 200
        data = response.json()
        assert data["resolved_tenant"] == "bask_telehealth_core"
        assert data["citations"]
        assert data["confidence_score"] >= 0.25
        results.append(data)

    citation_ids = [result["citations"][0]["source"] for result in results]
    assert len(set(citation_ids)) == len(queries)
    assert "TENANT-SCHEMA" in citation_ids[0]
    assert "RX-ROUTE" in citation_ids[1]
    assert "FORMULARY" in citation_ids[2]
    assert "OVERVIEW" in citation_ids[3]
