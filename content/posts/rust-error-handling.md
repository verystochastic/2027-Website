---
title: Error handling in Rust without the ceremony
date: 2026-10-22
excerpt: A pragmatic split -- thiserror for libraries, anyhow for binaries -- and why the question-mark operator does most of the work.
tags: [rust]
---

Rust’s error handling has a reputation for verbosity. In practice most of the
ceremony disappears once you pick a convention and keep to it. The convention
matters more than the crates.

## The rule of thumb

| Crate type | Use         | Why                                           |
| ---------- | ----------- | --------------------------------------------- |
| Library    | `thiserror` | Callers need typed errors they can match on.  |
| Binary     | `anyhow`    | You mostly want context and a good message.   |

## Libraries: typed errors

```rust
#[derive(Debug, thiserror::Error)]
pub enum ParseError {
    #[error("unexpected end of input")]
    Eof,
    #[error("invalid number at byte {0}")]
    BadNumber(usize),
}
```

Callers can match on `ParseError::Eof` and decide what to do. That is the whole
point of a library error: it is part of your API, as much as any function
signature.

## Binaries: context

```rust
use anyhow::{Context, Result};

fn load_config(path: &str) -> Result<Config> {
    let text = std::fs::read_to_string(path)
        .with_context(|| format!("reading config from {path}"))?;
    toml::from_str(&text).context("parsing config")
}
```

When this fails you get a chain like *parsing config: expected an equals sign
at line 3* -- exactly what you want to read in a terminal at the end of a long
day.

## The question mark does the rest

Almost every function becomes a straight line of `?`s. No nested matches, no
manual conversions; `From` implementations handle that. The ceremony was never
in the happy path. It was in not having a convention.
