# Lead Engineer Coding Assignment

## Context

This is an internal access request management tool. Employees request access to systems, tools, and environments, while approvers use company policy and requester profile information to decide whether access should be granted.

The foundation is already in place: authentication works end-to-end, there is a read-only dashboard listing access requests, and the backend has basic list endpoints. Your job is to build the core workflow and add an AI-assisted review experience on top of it.

The AI should help a human approver assess requests. It must not become the final approver or the authorization boundary.

Refer to the [README](./README.md) for setup instructions, seed data, and project structure.

## Tasks

### Task 1: Create Access Request

The "Request Access" button on the dashboard is currently disabled. Build a working flow that allows users to create access requests.

A request should capture the system or tool being requested, the relevant access scope or environment, the requested permission level, and a business justification. The requester role, job function, department, and employment type should come from the authenticated user's profile, not from request form input.

Think about what makes a good user experience here: permission choices, validation, error handling, and how the created request appears in the dashboard.

**Scope:** API endpoint, frontend form, validation, integration with the existing dashboard.

### Task 2: Access Policy Knowledge Base

Create a small local access policy knowledge base that the AI workflow can use when reviewing requests.

Model policies as separate, loadable documents. Each policy should make clear when it applies and how access should be evaluated. For example, you might have policies for GitHub, Salesforce, production data, Datadog, or admin permissions.

Each policy should include enough information to support a meaningful recommendation:

- Eligible requester roles or departments
- Allowed permission tiers
- Restricted or sensitive permissions
- Required business justification
- Escalation or denial conditions
- Examples of requests that should usually be approved or denied

**Scope:** policy format, policy loading strategy, and enough sample policy content to exercise the AI workflow.

### Task 3: Multi-Step AI Assessment Chain

Build a multi-step LLM workflow that turns an access request, trusted requester profile, and policy knowledge base into a policy-grounded recommendation.

The workflow should make it clear which policy context was selected or loaded, how the request was assessed against that context, and why the final recommendation was reached. The exact chain design is up to you. For example, you may split the workflow by policy selection, entitlement analysis, risk analysis, missing-information detection, or final recommendation.

The final output should recommend one of:

- `approve`
- `deny`
- `needs_more_information`

The recommendation should include confidence, risk level, rationale, policy citations, missing information, recommended permissions, and any approval conditions. It should support least privilege, including recommending narrower permissions when the requested access is broader than the user profile and policy justify.

Use structured outputs with validation rather than parsing free-form prose. Store enough assessment output for reviewers to inspect the selected policy context, intermediate assessment state, model metadata, errors, and final recommendation.

**Scope:** LLM provider integration, multi-step orchestration, policy grounding, structured output validation, persistence, retry/error handling.

### Task 4: Human-In-The-Loop Approval UX

Approvers and admins should be able to review pending access requests with the AI recommendation visible in the dashboard.

The human approver should be able to approve, deny, or request more information. Persist the human decision separately from the AI recommendation. Require a short human note when the approver overrides the AI recommendation, approves a high-risk request, or grants broader permissions than the AI recommended.

Authorization must be enforced server-side:

- Requesters should only see their own requests.
- Approvers can see all requests and make decisions.
- Admins have full access.

**Scope:** API endpoint(s), server-side authorization, role-aware UI actions, request state transitions, decision notes, dashboard updates.

## What We Are Looking For

We care less about which LLM provider you choose and more about the shape of your system:

- Clear separation between product logic, policy loading, and LLM calls
- A genuinely multi-step AI workflow with inspectable intermediate outputs
- Structured output schemas and validation
- Policy-grounded recommendations with citations
- Sensible handling of model failures, malformed output, retries, and latency
- Prompting that treats user-provided request text as untrusted input
- Human final authority and server-side authorization
- Clear product judgment around least privilege and access governance
