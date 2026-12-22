# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Truck fleet tire maintenance control. Two apps in one repo:
- `backend/` — ASP.NET Core Web API (.NET 11), solution `backend/FleetTire.sln`
- `frontend/` — Angular 19 SPA (standalone components, routing, SCSS)

## Commands

Backend (run from `backend/`):
- Build: `dotnet build`
- Run API: `dotnet run --project src/FleetTire.Api`
- Test all: `dotnet test`
- Single test: `dotnet test --filter "FullyQualifiedName~<TestName>"`

Frontend (run from `frontend/`):
- Install: `npm install`
- Dev server: `npx ng serve`
- Build: `npx ng build`
- Test all (headless): `npx ng test --watch=false --browsers=ChromeHeadless`
- Single spec: add `--include src/app/<path>/<name>.spec.ts` to the test command

## Architecture

- The Angular app talks to the API over HTTP; the API is the only source of truth for fleet and tire data. Keep business rules in the backend, not in Angular components.
- Backend test project `tests/FleetTire.Api.Tests` references `FleetTire.Api` directly, so controllers and services can be tested without starting a server.
- Backend uses controllers (`--use-controllers` template). New features go in `src/FleetTire.Api` as controller + service pairs.

## Status

Scaffold only: the default template weather endpoint and the Angular starter page are still in place. No domain model (trucks, tires, maintenance records) exists yet.
