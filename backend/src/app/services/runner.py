import time
import uuid
from datetime import datetime
from ..schemas.run import PlaygroundConfig, ExperimentRun
from ..services.provider import MockAdapter
from ..db.crud import save_run
from ..db.base import get_session

async def run_zero_shot(config: PlaygroundConfig) -> ExperimentRun:
    # Step 1: Compose the prompt
    prompt = ""
    if config.systemPrompt:
        prompt += f"System: {config.systemPrompt}\n"
    
    if config.mode == "few-shot" and config.examples:
        for example in config.examples:
            prompt += f"Input: {example.input}\nOutput: {example.output}\n"
    
    prompt += f"User: {config.userPrompt}"
    
    # Step 2: Call the provider
    provider = MockAdapter()
    start_time = time.time()
    response_text, meta = await provider.generate(prompt, config)
    latency_ms = int((time.time() - start_time) * 1000)
    
    # Step 3: Build the ExperimentRun
    experiment_run = ExperimentRun(
        id=str(uuid.uuid4()),
        timestamp=datetime.utcnow().isoformat(),
        config=config,
        response=response_text,
        provider="mock",
        model="mock-model",
        latencyMs=latency_ms,
        tokens=meta.get("tokens"),
        meta=meta
    )
    
    # Step 4: Save to DB
    with next(get_session()) as session:
        save_run(session, experiment_run)
    
    return experiment_run