# 🚀 Project Constitution: gemini.md

## 📊 Data Schemas

### Hero (Internal/Cache)
```json
{
  "id": "number",
  "name": "string",
  "localized_name": "string",
  "primary_attr": "string",
  "roles": ["string"],
  "image_url": "string"
}
```

### Counter Suggestion
```json
{
  "target_hero_id": "number",
  "counters": [
    {
      "hero_id": "number",
      "win_rate_advantage": "number",
      "match_count": "number",
      "reason": "string"
    }
  ]
}
```

### Item Build (Meta)
```json
{
  "hero_id": "number",
  "early_game": ["item_id"],
  "mid_game": ["item_id"],
  "late_game": ["item_id"],
  "situational": ["item_id"],
  "meta_win_rate": "number"
}
```

### Skill Build (Meta)
```json
{
  "hero_id": "number",
  "progression": [
    {"level": 1, "ability_id": "number"},
    {"level": 2, "ability_id": "number"}
  ],
  "talent_tree": ["choice_id"]
}
```

## 📜 Behavioral Rules
1. **Deterministic Logic**: LLMs are probabilistic; business logic must be deterministic (Node.js or Python tools).
2. **Data-First**: Define payload shapes before coding.
3. **SOP Supremacy**: Update Architecture SOPs before updating code.
4. **Self-Healing**: Analyze stack traces, patch tools, and update SOPs for every failure.

## 🏗️ Architectural Invariants
- **Layer 1 (Architecture)**: Markdown SOPs in `architecture/`.
- **Layer 2 (Navigation)**: LLM reasoning and routing.
- **Layer 3 (Tools)**: Atomic Python scripts in `tools/`.
- **Workbench**: Use `.tmp/` for intermediates.
