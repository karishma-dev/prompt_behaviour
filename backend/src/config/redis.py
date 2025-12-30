import os
from redis import Redis
from rq import Queue

redis_conn = Redis(
    host=os.getenv("REDIS_HOST", "localhost"),
    port=int(os.getenv(("REDIS_PORT"), 6379)),
    db=int(os.getenv("REDIS_DB", 0)),
    decode_responses=True
)

experiment_queue = Queue('experiments', connection=redis_conn)