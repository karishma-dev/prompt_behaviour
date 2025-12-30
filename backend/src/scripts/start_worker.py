# !/usr/bin/env python3
"""
RQ Worker for processing experiment jobs.
Run with python scripts/start_worker.py
"""
import sys
import os

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "backend"))

from rq import Worker, Queue, Connection
from config.redis import redis_conn, experiment_queue

with Connection(redis_conn):
    worker = Worker([experiment_queue], name="experiment_worker")
    worker.work()