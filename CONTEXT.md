# Project context

## Domain vocabulary

- **Console shell**: the persistent application frame containing the grouped
  sidebar, page header, search control, and routed content outlet.
- **Navigation group**: a task-defined collection of console destinations:
  Match Management, Publishing, Finance, or System.
- **Route-scoped search**: search state owned by the active shell route. The
  header owns interaction; future feature pages consume the shared query.
- **Placeholder route**: a navigable destination with shell context and an
  explicit forthcoming-feature message, not a live domain workflow.
- **API boundary**: the configured backend base URL combined with the `/api`
  prefix in `src/app/core/api/api-config.ts`.

## Task 1 boundaries

Task 1 establishes the shell and its contracts. Authentication, authorization,
live API requests, sports records, metrics, tables, and feature workflows are
deferred to later tasks.
