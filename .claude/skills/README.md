# Skills

Each skill is a folder containing a `SKILL.md` file:

```
skills/
  <skill-name>/
    SKILL.md
```

`SKILL.md` starts with frontmatter that tells Claude when to use it:

```markdown
---
name: <skill-name>
description: <when to use this skill, in one or two sentences>
---

Step-by-step instructions for the task.
```

Use skills for repeatable workflows, such as adding a new API endpoint or creating an Angular feature module.
