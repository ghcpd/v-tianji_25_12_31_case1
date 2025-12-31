# Frontend Todo Application – Collaborative Discussion Opening Posts

These are three discussion opening posts for GitHub Discussions, addressing architectural and design considerations as the project grows.

---

## Discussion 1: State Management Consistency as the Codebase Grows

**Title:** How should we standardize state management patterns as the project evolves?

---

### Opening Post

Hi everyone,

As we've been adding features and welcoming more contributors, I've noticed that our state management approach isn't entirely consistent, and I think it's worth discussing openly—especially before we add more features or stabilize patterns that new contributors will follow.

**The Current Situation**

Right now, we're using a mix of approaches:
- **Todos**: Managed via Context API with `useTodos` hook
- **Filters**: Managed with `useState` in the `FilterBar` component
- **Theme**: Managed with `useState` in the `App` component
- **UI toggles** (like showing/hiding the stats panel): Also `useState` in individual components

Each approach works fine in isolation, but they exist in different "layers" of the codebase with different conventions.

**Why This Matters**

As we grow, we're likely to have questions like:
- When should a new feature use Context vs. `useState`?
- If a feature needs to be accessed from multiple components, should we create a new Context, lift state, or find another pattern?
- How much state should live in a single Context before it becomes unwieldy?
- Will contributors need documentation just to understand *where* to put new state?

**The Trade-offs I'm Seeing**

**For centralizing everything in Context:**
- ✅ Single source of truth; easier to reason about data flow
- ✅ Makes cross-component dependencies explicit
- ✅ Easier to add features that touch multiple parts of the app
- ❌ Could make the provider prop-drilling verbose
- ❌ Might feel like over-engineering for small features
- ❌ Could slow down a component that only needs one piece of data

**For keeping state distributed (close to where it's used):**
- ✅ Simpler and faster to add small, isolated features
- ✅ Lower barrier to entry for new contributors
- ✅ Components feel more self-contained
- ❌ Makes it unclear where state should live when a feature grows
- ❌ Harder to share state between components that weren't designed together
- ❌ Can accidentally create multiple sources of truth

**Open Questions**

1. Do you think the current mixed approach is acceptable for a project at our stage, or is it already causing confusion?
2. If we were to standardize, what would you prefer—a unified Context strategy, keeping state as local as possible, or something hybrid?
3. Are there patterns or tools (like Zustand, Redux, or Jotai) you think would fit our project better than the current approach?
4. What would help new contributors understand our state management philosophy?

**What I'd Love to Hear**

- If you've contributed recently: Did you feel uncertain about where to put state? How did you decide?
- If you're considering contributing: What state management approach would feel most natural to you?
- If you have experience with larger projects: How did you standardize this across your teams?

This isn't about making a change immediately—it's about aligning on what we want as we grow. Looking forward to hearing your thoughts!

---

## Discussion 2: Sharing UI State Across Components

**Title:** How should we handle state that needs to be shared across multiple components?

---

### Opening Post

Hi everyone,

I want to surface a design question that's come up a few times: **How should state be shared when multiple components depend on it?**

**The Concrete Issue**

In our app, `FilterBar` manages a filter state (showing All, Active, or Completed todos). This filter affects how todos should be displayed, but `TodoList`—the component that actually renders the todos—doesn't have access to this filter state. Right now, `TodoList` shows all todos regardless of the filter.

This works (kind of), but it raises questions about the broader pattern:
- Should `FilterBar` control what `TodoList` displays?
- Should the filter be lifted up to a shared context or parent?
- Should `TodoList` re-request its data based on a filter parameter?
- Are there other features we'll add that will have the same challenge?

**Why This Matters**

As we add more features, we'll likely have more cross-component dependencies. For example:
- A "search" input that filters todos
- A "sort" dropdown that affects todo ordering
- A "categories" or "tags" feature that multiple components display
- A "bulk actions" selector that coordinates with the todo list

We want a pattern that's:
- **Predictable**: Contributors can learn the pattern once and apply it to new features
- **Not tightly coupled**: Components shouldn't depend on implementation details of other components
- **Not overly complex**: We shouldn't need a state management library just to share a filter

**The Options (As I See Them)**

**1. Lift State to Context**
- Move filter state to `TodoContext`, alongside todos
- `FilterBar` and `TodoList` both read and update it
- ✅ Clear data flow; both components have access
- ❌ Adds to Context complexity; mixes UI state with domain state
- ❌ Requires `TodoList` to re-render when filter changes (though that's likely necessary anyway)

**2. Lift State to a Parent Component**
- Move filter state to `App`, pass it as props to both `FilterBar` and `TodoList`
- ✅ Simple; no new abstractions needed
- ❌ `App` becomes a "god component" if we do this for every shared state
- ❌ Increases prop drilling as features grow

**3. Keep State Local, but Allow "Registration" or "Publishing"**
- `FilterBar` keeps filter state, but notifies `TodoList` somehow (custom events, a separate store, etc.)
- ✅ Keeps components somewhat independent
- ✅ Works for loosely coupled features
- ❌ Less predictable data flow; harder to debug

**4. Use a Separate State Management Tool**
- Integrate something like Zustand, Jotai, or Redux for this kind of shared state
- ✅ Scales well for complex state interactions
- ✅ Well-established patterns and tooling
- ❌ Adds a dependency and complexity that might not be needed yet

**Open Questions**

1. Have you run into this issue in your own work? How did you solve it?
2. Do you think this is a symptom of a broader design issue, or just a localized implementation detail?
3. For a project at our size, which approach feels most natural to you?
4. Are there features you're planning that would have similar cross-component dependencies?

**What I'd Love to Hear**

- Contributors with React experience: What patterns have you found work best?
- New contributors: What felt confusing about the current setup?
- Anyone planning a feature: How do you think this affects your plan?

The goal here is to find a pattern that works for *this* project at *this* stage, not to force a particular solution. Let's figure out what makes sense together.

---

## Discussion 3: Performance Considerations and Timing of Optimization

**Title:** When should we start optimizing performance, and where should we focus first?

---

### Opening Post

Hi everyone,

I want to raise a performance-related question that I think deserves community input: **How do we balance performance optimization with keeping the codebase simple and approachable?**

**What We Have Now**

Currently, the app:
- **Recalculates derived data** (like `completedCount` and `activeCount`) on every render, even when todos haven't changed
- **Saves to localStorage** on every state change (no debouncing or batching)
- **Re-renders components** more often than strictly necessary (e.g., `FilterBar` re-renders whenever any todo changes, even if the filter hasn't)
- **Filters todos** in multiple components independently, recalculating the same filtered list multiple times

None of these patterns have caused obvious user-facing problems yet, but they're worth discussing because they could become issues as the app scales.

**Why This Matters**

Performance optimizations have trade-offs:

**For optimizing now:**
- ✅ Establish good habits early
- ✅ Avoid refactoring later if the app grows significantly
- ✅ Show best practices to new contributors
- ❌ Can introduce complexity that makes the code harder to understand
- ❌ Might be premature if the app never grows to need it
- ❌ Distracts from features and core functionality

**For optimizing later:**
- ✅ Keeps the codebase simple and approachable for new contributors
- ✅ Lets us focus on features and user experience first
- ✅ We'll have more data about what actually needs optimizing
- ❌ Could require refactoring if we wait too long
- ❌ Bad patterns might become embedded in the codebase

**Specific Concerns**

1. **Derived Data Recalculation**
   - `completedCount` and `activeCount` are recalculated on every render
   - Could be memoized with `useMemo`
   - Is this worth the extra code now?

2. **localStorage Writes**
   - We write to localStorage on every todo change
   - Could batch writes or debounce
   - Are these writes noticeable? Do they matter?

3. **Unnecessary Re-renders**
   - Components re-render when unrelated state changes
   - Could use `React.memo`, `useMemo`, or better Context structure
   - Would this actually improve perceived performance?

4. **Redundant Filtering**
   - `FilterBar` and potentially `TodoList` both filter todos
   - Could cache the filtered result
   - Is this actually a bottleneck?

**Open Questions**

1. Have you noticed any performance issues in the current app, even minor ones?
2. If you were adding a feature, would you want to see these optimizations, or would you prefer simpler code?
3. At what point do *you* think it's worth introducing optimizations? (e.g., "when we hit 1000 todos," or "when profiling shows a problem")
4. Are there any optimizations you think are worth doing now vs. later?

**What I'd Love to Hear**

- **Users or testers**: Does the app feel fast or slow to you? Any lag?
- **Contributors**: Would optimizations help you contribute, or would they get in the way?
- **Folks with performance experience**: What's your philosophy on when to optimize?
- **Anyone planning a feature that adds data or complexity**: Do you think performance matters for your feature?

**My Thought (Not a Proposal)**

My instinct is that we're not at a critical scale yet, but it's worth keeping performance in mind as we add features. I'd rather optimize a bit as we grow than have to refactor a lot later. But I want to hear what *you* think makes sense for this project.

Let's figure out a philosophy that works for us as a team.

---

## How to Use These Posts

Each post is ready to be published as a GitHub Discussion. They can be:
- Posted as-is
- Adapted to reflect your community's voice
- Used as templates for similar discussions in other projects
- Expanded with links to relevant code or issues

The goal is to frame these as genuine invitations for input, not as problem statements that have already been decided.
