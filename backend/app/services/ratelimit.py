"""A small in-memory limit on writes per client address.

It protects a single-process server. With several processes or machines,
replace it with a shared store such as Redis.
"""

import threading
import time
from collections import defaultdict, deque

from flask import request

from ..utils.responses import error

WINDOW_SECONDS = 60


def init_rate_limit(app):
    limit = app.config["WRITES_PER_MINUTE"]
    hits = defaultdict(deque)
    lock = threading.Lock()

    @app.before_request
    def limit_writes():
        if limit <= 0 or request.method not in ("POST", "PUT", "PATCH", "DELETE"):
            return None
        now = time.monotonic()
        with lock:
            # Forget idle addresses so the table cannot grow without bound.
            if len(hits) > 5000:
                for key in [k for k, v in hits.items() if not v or now - v[-1] > WINDOW_SECONDS]:
                    del hits[key]
            recent = hits[request.remote_addr]
            while recent and now - recent[0] > WINDOW_SECONDS:
                recent.popleft()
            if len(recent) >= limit:
                response, status = error(
                    "too_many_requests", "Too many changes at once. Wait a minute and try again.", 429
                )
                response.headers["Retry-After"] = str(WINDOW_SECONDS)
                return response, status
            recent.append(now)
        return None
