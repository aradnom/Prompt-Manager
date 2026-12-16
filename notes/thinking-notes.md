## Google

Docs:

- https://docs.cloud.google.com/vertex-ai/generative-ai/docs/reference/rest/v1beta1/GenerationConfig#ThinkingConfig
- https://docs.cloud.google.com/vertex-ai/generative-ai/docs/thinking#budget

Fields:

- `includeThoughts`: boolean
- `thinkingBudget`: integer, token budget for the request
- `thinkingLevel`: enum, `MINIMAL/LOW/MEDIUM/HIGH`, also `THINKING_LEVEL_UNSPECIFIED`, which I assume is 0

Other notes:

- Gemini 3 and 4 models use `thinkingLevel`; supported values vary by model (Gemini 4, 3.8 Flash and 3.1 Pro reject `MINIMAL`)
- Thinking cannot be fully turned off on these models, only lowered
- I _think_ for Gemini 2.5 and ealier, only `thinkingBudget` is supported

## OpenAI

Docs:

- https://platform.openai.com/docs/api-reference/chat/create

Fields:

- `reasoning_effort`: string, currently supported values are `none`, `minimal`, `low`, `medium`, `high`, and `xhigh`

Other notes:

- gpt-5.1 defaults to none, which does not perform reasoning. The supported reasoning values for gpt-5.1 are none, low, medium, and high.
- All models before gpt-5.1 default to medium reasoning effort, and do not support none.
- The gpt-5-pro model defaults to (and only supports) high reasoning effort.
- xhigh is supported for all models after gpt-5.1-codex-max.
- gpt-5.5, gpt-5.6-\*, gpt-6-luna and gpt-6.1-terra default to medium and accept none.
- gpt-6.1-sol, gpt-6.2-sol and the Astra models reject none; low is the floor.

## Anthropic

Docs:

- https://platform.claude.com/docs/en/api/messages/create

Fields:

- `thinking`: object of the shape `{ type, budget }`, where `type` can be `enabled`, `disabled` or `adaptive` and `budget` is a max tokens integer

Other notes:

- When enabled, responses include thinking content blocks showing Claude's thinking process before the final answer. Might have to filter the thinking blocks out.
- `budget` minimum is 1024
- Claude 4.7 and later reject `enabled`/`budget_tokens`; use `adaptive` plus `output_config.effort`
- Thinking is on by default from the Claude 5 generation. `disabled` works on Opus 5, Sonnet 5 and Haiku 5.5; Sonnet 5.5 takes `between_tools` instead; Opus 5.5 and Fable can't turn it off

## Grok

Docs:

- https://docs.x.ai/developers/api-reference#chat-completions

Fields:

- `reasoning_effort`: string, values vary by model

Other notes:

- grok-4.5, 4.6 and 4.7 accept low, medium and high (default) and can't turn reasoning off
- grok-4.3 also accepts none; it defaults to low
- The docs don't list `reasoning_effort` for grok-4.20-0309-\*, so we don't send it
