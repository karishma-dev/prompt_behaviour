import time
import uuid
from datetime import datetime
from schemas.run import PlaygroundConfig, ExperimentRun
from services.provider import MockAdapter

async def run_zero_shot(config: PlaygroundConfig) -> ExperimentRun:
    # Step 1: Compose the prompt (business logic: for zero-shot, just system + user)
    prompt = ""
    if config.systemPrompt:
        prompt += f"System: {config.systemPrompt}\n"
    prompt += f"User: {config.userPrompt}\n"

    # Step 2: Call the provider (mock for now; later real LLM)
    provider = MockAdapter()
    start_time = time.time()
    response_text, meta = await provider.generate(prompt, config)
    latency_ms = int((time.time() - start_time) * 1000)

    # Step 3: Build and return the ExperimentRun (standardized response)
    return ExperimentRun(
        id=str(uuid.uuid4()), # Unique ID, like generating an ObjectId in Mongo
        timestamp=datetime.utcnow().isoformat(), # ISO string for frontend
        config=config, # Echo back the config
        response=response_text,  # The model's output
        provider="mock",  # Provider name
        model="mock-model", # Model name
        latencyMs=latency_ms, # How long it took
        tokens=meta.get("tokens", 0), # Mock token usage
        meta=meta # Any extra data
    )