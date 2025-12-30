import asyncio
import random
from typing import Tuple, Dict, Any
from ..schemas.run import PlaygroundConfig

class MockAdapter:
    async def generate(self, prompt: str, config: PlaygroundConfig) -> Tuple[str, Dict[str, Any]]:
        # Simulate API latency (random 200-800ms, like real LLM calls)
        await asyncio.sleep(random.uniform(0.2, 0.8))

        # Mock response: Generate fake text based on prompt length / temperature
        # (Business logic: Higher temperature = more "creative" response)
        base_length = len(prompt) // 10
        creativity_factor = int(config.temperature * 10) if config.temperature else 5
        response_length = min(base_length + creativity_factor, 100) # Cap at 100 chars

        # Fake response text
        response_text = f"Mock response to: '{prompt[:50]}...'. Temperature: {config.temperature}, Creativity: {creativity_factor}."
        if config.temperature and config.temperature > 0.8:
            response_text += " (High creativity mode activated!)"

        meta = {
            "tokens": {
                "prompt": len(prompt.split()),
                "completion": len(response_text.split())
            },
            "model": "mock-gpt-4o",
            "finish_reason": "stop"
        }

        return response_text, meta