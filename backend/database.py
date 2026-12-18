import json
import os
import sqlite3
from typing import Any, Dict, List

DB_PATH = os.path.join(os.path.dirname(__file__), "spatial_studio.db")


def get_db_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS knowledge_chunks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            tenant_id TEXT NOT NULL,
            title TEXT NOT NULL,
            content TEXT NOT NULL,
            embedding TEXT,
            metadata TEXT
        )
    """)

    bask_chunks = [
        (
            "bask_telehealth_core",
            "Multi-Tenant Telehealth & E-Prescribing Architecture",
            "Next.js/React frontend with TypeScript tRPC and Drizzle/Prisma SQL schema isolation across clinic tenants. Tenant-scoped queries isolate patient, provider, prescription, and clinic-brand records.",
            "[PROTOCOL-ID: TENANT-SCHEMA-ISOLATION-01]",
            "architecture",
        ),
        (
            "bask_telehealth_core",
            "Event-Driven Async Prescription Routing",
            "AWS SQS, EventBridge, and Lambda process e-prescription events through idempotent queues designed to prevent duplicate or dropped prescription events. Retry backoff and dead-letter queue isolation surface failed pharmacy events for recovery.",
            "[EVENT-ID: RX-ROUTE-IDEMPOTENCY-02]",
            "routing",
        ),
        (
            "bask_telehealth_core",
            "Clinical Contraindication & Dosage Safety Gate",
            "Fail-closed clinical safety gate abstains below 0.25 retrieval confidence. Strict Pydantic/Zod schema validation and contraindication checks block unsupported or unsafe drug-interaction and dosage decisions.",
            "[PROTOCOL-ID: CLINICAL-SAFETY-GATE-03]",
            "safety",
        ),
        (
            "bask_telehealth_core",
            "Pharmacy Network & Formulary Sync",
            "Warm formulary and pharmacy-network cache lookup targets sub-20ms retrieval compared with 420ms cold database queries. Synchronization supports pharmacy networks and direct-to-consumer fulfillment workflows.",
            "[EVENT-ID: FORMULARY-CACHE-SYNC-04]",
            "formulary",
        ),
        (
            "bask_telehealth_core",
            "HIPAA Audit Trail & Legible AI Automation",
            "Every automated intake, dosage verification, and prescription-routing action is logged with transparent reasoning and provenance for providers, auditors, and patients to review.",
            "[PROTOCOL-ID: HIPAA-AUDIT-TRAIL-05]",
            "compliance",
        ),
        (
            "bask_telehealth_core",
            "Company Overview: Shopify for E-Prescribing",
            "Bask Health is a Shopify for E-Prescribing infrastructure platform that enables healthcare brands and telehealth clinics to launch compliant clinical workflows with pharmacy fulfillment end to end.",
            "[PROTOCOL-ID: BASK-PLATFORM-OVERVIEW-06]",
            "overview",
        ),
    ]

    cursor.execute("DELETE FROM knowledge_chunks WHERE tenant_id = ?", ("bask_telehealth_core",))
    cursor.executemany(
        """
        INSERT INTO knowledge_chunks (tenant_id, title, content, embedding, metadata)
        VALUES (?, ?, ?, ?, ?)
        """,
        [
            (
                tenant_id,
                title,
                content,
                None,
                json.dumps({"citation_id": citation_id, "category": category, "tenant": tenant_id}),
            )
            for tenant_id, title, content, citation_id, category in bask_chunks
        ],
    )

    legacy_chunks = [
        (
            "agentpress",
            "Vector Knowledge Index v4",
            "Primary embedding space for tenant telemetry, autonomous agent orchestration, and behavioral analytics across distributed nodes.",
            json.dumps([0.15, 0.88, 0.32, 0.74]),
            json.dumps({"category": "telemetry", "version": "4.2"}),
        ),
        (
            "timple_ai",
            "Timple Neural Synthesizer",
            "Advanced spatial AI agent framework for predictive workflow automation and real-time visualization dashboards.",
            json.dumps([0.31, 0.62, 0.84, 0.45]),
            json.dumps({"category": "ai_core", "framework": "Timple-v3"}),
        ),
        (
            "irukadark",
            "Irukadark Low-Latency Grid",
            "Ultra-fast edge computing mesh engineered to achieve sub-100ms micro-task execution across distributed geographic zones.",
            json.dumps([0.76, 0.21, 0.55, 0.90]),
            json.dumps({"category": "edge", "latency_target_ms": 100}),
        ),
    ]
    for tenant_id, _, _, _, _ in legacy_chunks:
        cursor.execute("SELECT 1 FROM knowledge_chunks WHERE tenant_id = ? LIMIT 1", (tenant_id,))
        if cursor.fetchone() is None:
            cursor.execute(
                """
                INSERT INTO knowledge_chunks (tenant_id, title, content, embedding, metadata)
                VALUES (?, ?, ?, ?, ?)
                """,
                next(chunk for chunk in legacy_chunks if chunk[0] == tenant_id),
            )

    conn.commit()
    conn.close()


def fetch_chunks_for_tenant(tenant_id: str) -> List[Dict[str, Any]]:
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        """
        SELECT id, tenant_id, title, content, embedding, metadata
        FROM knowledge_chunks
        WHERE tenant_id = ?
        """,
        (tenant_id.lower().strip(),),
    )
    rows = cursor.fetchall()
    conn.close()

    results = []
    for row in rows:
        embedding = []
        metadata = {}
        try:
            if row["embedding"]:
                embedding = json.loads(row["embedding"])
        except (json.JSONDecodeError, TypeError):
            embedding = []
        try:
            if row["metadata"]:
                metadata = json.loads(row["metadata"])
        except (json.JSONDecodeError, TypeError):
            metadata = {}

        results.append({
            "chunk_id": row["id"],
            "tenant_id": row["tenant_id"],
            "title": row["title"],
            "content": row["content"],
            "embedding": embedding,
            "metadata": metadata,
        })
    return results
